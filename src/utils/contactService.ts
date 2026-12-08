export interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  phone: string;
  area: string;
  brief: string;
}

export interface SubmissionResult {
  ok: boolean;
  mode: 'endpoint' | 'web3forms' | 'local';
  message?: string;
}

export async function submitInquiry(payload: InquiryPayload): Promise<SubmissionResult> {
  const customEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();
  const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (customEndpoint) {
    const res = await fetch(customEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        _subject: `m-AdCall Inquiry: ${payload.area} (${payload.company})`,
      }),
    });

    if (!res.ok) {
      throw new Error(`Submission failed with status ${res.status}. Please retry or email support@m-adcall.com.`);
    }
    return { ok: true, mode: 'endpoint' };
  }

  if (web3Key) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3Key,
        subject: `m-AdCall Inquiry: ${payload.area} (${payload.company})`,
        from_name: payload.name,
        ...payload,
      }),
    });

    const data = (await res.json()) as { success?: boolean; message?: string };
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Could not deliver inquiry right now. Please email support@m-adcall.com.');
    }
    return { ok: true, mode: 'web3forms' };
  }

  // Fallback interactive confirmation when .env endpoint keys are not configured yet
  await new Promise((resolve) => setTimeout(resolve, 320));
  return {
    ok: true,
    mode: 'local',
    message: 'Captured in preview mode (configure VITE_FORM_ENDPOINT or VITE_WEB3FORMS_ACCESS_KEY in .env for email delivery).',
  };
}
