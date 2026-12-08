export function TopUtilityBar() {
  return (
    <div className="overflow-hidden border-t-[3px] border-t-cobalt border-b border-charcoalCard bg-charcoal px-4 py-2 text-xs text-paper/90">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 whitespace-nowrap">
        <div className="flex min-w-0 items-center gap-2 overflow-hidden leading-snug">
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-limePulse" />
          <span className="truncate font-medium">Est. 2012 · Indore, MP</span>
          <span className="hidden text-paper/35 sm:inline">·</span>
          <span className="hidden font-medium text-limePulse sm:inline">7.6M+ Users</span>
          <span className="hidden text-paper/35 md:inline">·</span>
          <span className="hidden text-paper/80 md:inline">100M+ HD Ads</span>
        </div>
        <div className="hidden shrink-0 items-center gap-2 text-paper/80 sm:flex">
          <span className="font-medium text-tangerine">IAMAI Startup of the Year 2015</span>
        </div>
      </div>
    </div>
  );
}
