type Status = 'vested' | 'unvested' | 'active' | 'exited';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const styles: Record<Status, string> = {
    active: 'bg-green-50 text-green-700 border-green-200',
    exited: 'bg-gray-50 text-gray-600 border-gray-200',
    vested: 'bg-blue-50 text-blue-700 border-blue-200',
    unvested: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  const label: Record<Status, string> = {
    active: 'Active',
    exited: 'Exited',
    vested: 'Vested',
    unvested: 'Unvested',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${styles[status]} ${
        className ?? ''
      }`.trim()}
    >
      {label[status]}
    </span>
  );
};
