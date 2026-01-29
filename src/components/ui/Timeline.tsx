import type { ReactNode } from 'react';

interface TimelineProps {
  children: ReactNode;
  className?: string;
}

export const Timeline = ({ children, className }: TimelineProps) => {
  return <div className={`space-y-3 ${className ?? ''}`.trim()}>{children}</div>;
};

interface TimelineItemProps {
  title: string;
  detail?: string;
  meta?: string;
  right?: ReactNode;
}

export const TimelineItem = ({ title, detail, meta, right }: TimelineItemProps) => {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 h-2 w-2 rounded-full bg-indigo-300" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-sm font-medium text-gray-900">{title}</div>
            {detail ? <div className="mt-1 text-sm text-gray-700">{detail}</div> : null}
          </div>
          {right ? <div className="shrink-0">{right}</div> : null}
        </div>
        {meta ? <div className="mt-1 text-xs text-gray-500">{meta}</div> : null}
      </div>
    </div>
  );
};
