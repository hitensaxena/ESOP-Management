import type { ReactNode } from 'react';

interface ListCardProps {
  title: string;
  meta?: string;
  description?: string;
  status?: ReactNode;
  action?: ReactNode;
  right?: ReactNode;
  onClick?: () => void;
  className?: string;
  children?: ReactNode;
}

export const ListCard = ({
  title,
  meta,
  description,
  status,
  action,
  right,
  onClick,
  className,
  children,
}: ListCardProps) => {
  return (
    <div
      className={`${onClick ? 'cursor-pointer hover:bg-gray-50' : ''} rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-[0_1px_1px_rgba(0,0,0,0.04)] ${
        className ?? ''
      }`.trim()}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onClick();
            }
          : undefined
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <div className="truncate text-sm font-medium text-gray-900">{title}</div>
            {status ? <div className="shrink-0">{status}</div> : null}
          </div>
          {meta ? <div className="truncate text-xs text-gray-500">{meta}</div> : null}
          {description ? <div className="text-sm text-gray-700">{description}</div> : null}
          {children ? <div className="pt-2">{children}</div> : null}
        </div>

        <div className="shrink-0 flex items-start gap-2">
          {right ? <div>{right}</div> : null}
          {action ? <div>{action}</div> : null}
        </div>
      </div>
    </div>
  );
};
