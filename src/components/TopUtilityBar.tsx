export function TopUtilityBar() {
  return (
    <div className="overflow-hidden border-t-[3px] border-t-[#126B72] border-b border-[#E6E3DC] bg-white px-4 py-2 text-xs text-[#111A1D]">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 whitespace-nowrap">
        <div className="flex min-w-0 items-center gap-2 overflow-hidden leading-snug">
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#126B72]" />
          <span className="truncate font-medium text-[#111A1D]">Est. 2012 · Indore, MP</span>
          <span className="hidden text-[#111A1D]/30 sm:inline">·</span>
          <span className="hidden font-semibold text-[#126B72] sm:inline">7.6M+ Users</span>
          <span className="hidden text-[#111A1D]/30 md:inline">·</span>
          <span className="hidden text-[#111A1D]/75 md:inline">100M+ HD Ads</span>
        </div>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <span className="font-semibold text-[#126B72]">IAMAI Startup of the Year 2015</span>
        </div>
      </div>
    </div>
  );
}
