import { Check } from 'lucide-react';

interface ToastProps {
  toast: { title: string; msg: string } | null;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-50 rounded-xl border border-charcoalCard bg-charcoal px-4 py-3.5 text-paper shadow-xl sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-sm sm:px-5 sm:py-4"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-limePulse text-ink">
          <Check className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0 text-xs">
          <p className="font-display text-sm font-semibold text-white">{toast.title}</p>
          <p className="mt-0.5 break-words text-paper/80">{toast.msg}</p>
        </div>
      </div>
    </div>
  );
}
