import { useEffect } from 'react';
import { Facebook, Linkedin, X } from 'lucide-react';
import type { PersonProfile } from '../data/types';

interface ProfileDrawerProps {
  person: PersonProfile | null;
  onClose: () => void;
}

export function ProfileDrawer({ person, onClose }: ProfileDrawerProps) {
  useEffect(() => {
    if (!person) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [person, onClose]);

  if (!person) return null;

  return (
    <div
      id="profileBackdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profName"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="drawer-panel flex flex-col justify-between overflow-y-auto border-l border-sageBorder bg-surfaceWhite p-5 text-ink shadow-2xl max-sm:mx-auto max-sm:my-[5vh] max-sm:h-auto max-sm:max-h-[90vh] max-sm:w-[94vw] max-sm:rounded-2xl max-sm:border sm:ml-auto sm:h-full sm:w-full sm:max-w-md sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-2 border-b hairline pb-4">
            <span className="text-xs font-semibold text-cobalt">Executive Profile</span>
            <button
              type="button"
              aria-label="Close profile"
              onClick={onClose}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border hairline hover:bg-charcoal hover:text-paper sm:h-8 sm:w-8"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <img
              src={person.photo}
              alt={`${person.name} — ${person.role}`}
              className="h-16 w-16 shrink-0 rounded-full border-2 border-tangerine object-cover object-top shadow-md sm:h-20 sm:w-20"
            />
            <div className="min-w-0">
              <h3 id="profName" className="font-serif text-xl font-bold text-ink sm:text-2xl">
                {person.name}
              </h3>
              <p className="text-sm font-semibold text-cobalt">
                {person.din ? `${person.role} · DIN ${person.din} · Appt. ${person.appointed}` : person.role}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3.5 text-sm leading-relaxed text-inkMuted">
            {person.fullBio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 border-t hairline pt-5">
            {person.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border hairline bg-sageMain px-3.5 py-2 text-xs font-semibold text-ink hover:border-charcoal sm:min-h-0"
              >
                {s.icon === 'linkedin' ? (
                  <Linkedin className="h-3.5 w-3.5 text-cobalt" />
                ) : (
                  <Facebook className="h-3.5 w-3.5 text-cobalt" />
                )}
                <span>{s.label} Profile ↗</span>
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 min-h-[44px] w-full rounded-lg border hairline bg-sageMain py-2.5 text-xs font-semibold text-ink hover:border-charcoal sm:min-h-0"
        >
          Close Profile
        </button>
      </aside>
    </div>
  );
}
