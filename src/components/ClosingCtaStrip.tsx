import { ArrowRight, ArrowUpRight } from 'lucide-react';

export interface ClosingCtaAction {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

interface ClosingCtaStripProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction: ClosingCtaAction;
  secondaryAction?: ClosingCtaAction;
  theme?: 'light' | 'dark';
  className?: string;
}

function renderActionButton(action: ClosingCtaAction, isPrimary: boolean, isDark: boolean) {
  const icon = action.external ? <ArrowUpRight className="h-4 w-4 shrink-0" /> : <ArrowRight className="h-4 w-4 shrink-0" />;

  const classes = isPrimary
    ? isDark
      ? 'inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-limePulse px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:bg-teal-300 sm:w-auto md:min-h-0'
      : 'inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal sm:w-auto md:min-h-0'
    : isDark
    ? 'inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 font-display text-sm font-semibold text-paper transition hover:border-limePulse hover:text-limePulse sm:w-auto md:min-h-0'
    : 'inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-charcoal bg-sageMain px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:bg-charcoal hover:text-paper sm:w-auto md:min-h-0';

  if (action.href) {
    return (
      <a
        href={action.href}
        target={action.external ? '_blank' : undefined}
        rel={action.external ? 'noopener noreferrer' : undefined}
        onClick={action.onClick}
        className={classes}
      >
        <span>{action.label}</span>
        {icon}
      </a>
    );
  }

  return (
    <button type="button" onClick={action.onClick} className={classes}>
      <span>{action.label}</span>
      {icon}
    </button>
  );
}

/**
 * Reusable contextual closing CTA strip supporting primary and secondary actions above page footers.
 */
export function ClosingCtaStrip({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  theme = 'light',
  className = '',
}: ClosingCtaStripProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={
        isDark
          ? `studio-dark-wash flex flex-col items-start justify-between gap-6 rounded-2xl border border-charcoalCard p-6 text-paper card-soft sm:p-8 lg:flex-row lg:items-center ${className}`
          : `flex flex-col items-start justify-between gap-6 rounded-2xl border hairline border-t-4 border-t-[#0E7490] bg-surfaceWhite p-6 text-ink card-soft sm:p-8 lg:flex-row lg:items-center ${className}`
      }
    >
      <div className="min-w-0 max-w-2xl">
        {eyebrow && (
          <span
            className={`font-mono text-xs font-semibold uppercase tracking-wider ${
              isDark ? 'text-limePulse' : 'text-[#0E7490]'
            }`}
          >
            {eyebrow}
          </span>
        )}
        <h3 className={`mt-1.5 font-serif text-2xl font-bold sm:text-3xl ${isDark ? 'text-white' : 'text-ink'}`}>
          {title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-paper/80' : 'text-inkMuted'}`}>{description}</p>
      </div>

      <div className="flex w-full shrink-0 flex-wrap gap-3 lg:w-auto">
        {renderActionButton(primaryAction, true, isDark)}
        {secondaryAction && renderActionButton(secondaryAction, false, isDark)}
      </div>
    </div>
  );
}
