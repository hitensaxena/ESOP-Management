interface AllocationStripProps {
  vestedPercent: number;
  unvestedPercent: number;
  remainingPercent: number;
  showBreakdown?: boolean;
  className?: string;
}

export const AllocationStrip = ({
  vestedPercent,
  unvestedPercent,
  remainingPercent,
  showBreakdown = true,
  className,
}: AllocationStripProps) => {
  const clamp = (n: number) => Math.max(0, Math.min(100, n));
  const v = clamp(vestedPercent);
  const u = clamp(unvestedPercent);
  const r = clamp(remainingPercent);

  const total = v + u + r;
  const safeTotal = total === 0 ? 1 : total;

  const vw = (v / safeTotal) * 100;
  const uw = (u / safeTotal) * 100;
  const rw = (r / safeTotal) * 100;

  return (
    <div className={`space-y-2 ${className ?? ''}`.trim()}>
      <div className="h-3 w-full overflow-hidden rounded-full border border-gray-200 bg-gray-100">
        <div className="h-full flex">
          <div className="h-full bg-blue-200 transition-all duration-500" style={{ width: `${vw}%` }} />
          <div className="h-full bg-gray-200 transition-all duration-500" style={{ width: `${uw}%` }} />
          <div className="h-full bg-gray-100 transition-all duration-500" style={{ width: `${rw}%` }} />
        </div>
      </div>
      {showBreakdown ? (
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div>
            <div className="text-gray-600">Vested</div>
            <div className="mt-1 font-medium text-gray-900">{Math.round(v)}%</div>
          </div>
          <div>
            <div className="text-gray-600">Unvested</div>
            <div className="mt-1 font-medium text-gray-900">{Math.round(u)}%</div>
          </div>
          <div>
            <div className="text-gray-600">Remaining pool</div>
            <div className="mt-1 font-medium text-gray-900">{Math.round(r)}%</div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
