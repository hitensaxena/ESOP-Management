interface ProgressBarProps {
  value: number;
  labelLeft?: string;
  labelRight?: string;
  tone?: 'accent' | 'neutral';
  className?: string;
}

export const ProgressBar = ({ value, labelLeft, labelRight, tone = 'accent', className }: ProgressBarProps) => {
  const v = Math.max(0, Math.min(100, value));
  const fillClassName = tone === 'accent' ? 'bg-blue-200' : 'bg-gray-200';

  return (
    <div className={`space-y-1 ${className ?? ''}`.trim()}>
      {(labelLeft || labelRight) && (
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="truncate">{labelLeft}</div>
          <div className="shrink-0 text-gray-700">{labelRight}</div>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 border border-gray-200">
        <div className={`h-full ${fillClassName} transition-all duration-500`} style={{ width: `${v}%` }} />
      </div>
    </div>
  );
};
