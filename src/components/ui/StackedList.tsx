import type { ReactNode } from 'react';

interface StackedListProps {
  children: ReactNode;
  className?: string;
}

export const StackedList = ({ children, className }: StackedListProps) => {
  return (
    <div className={`overflow-hidden rounded-lg border border-gray-200 bg-white ${className ?? ''}`.trim()}>
      <div className="divide-y divide-gray-200">{children}</div>
    </div>
  );
};

interface StackedListItemProps {
  children: ReactNode;
  onClick?: () => void;
  right?: ReactNode;
  className?: string;
}

export const StackedListItem = ({ children, onClick, right, className }: StackedListItemProps) => {
  return (
    <div
      className={`${onClick ? 'cursor-pointer hover:bg-gray-50' : ''} px-4 py-3 ${className ?? ''}`.trim()}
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
        <div className="min-w-0">{children}</div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
    </div>
  );
};
