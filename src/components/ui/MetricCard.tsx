import type { ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  meta?: string;
  right?: ReactNode;
  className?: string;
}

export const MetricCard = ({ label, value, meta, right, className }: MetricCardProps) => {
  return (
    <div
      className={`rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-[0_1px_1px_rgba(0,0,0,0.04)] ${
        className ?? ''
      }`.trim()}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-medium text-gray-600">{label}</div>
          <div className="mt-2 text-2xl font-semibold text-gray-900">{value}</div>
          {meta ? <div className="mt-1 text-xs text-gray-500">{meta}</div> : null}
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
    </div>
  );
};
