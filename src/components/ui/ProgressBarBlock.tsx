import { ProgressBar } from './ProgressBar';

interface ProgressBarBlockProps {
  label: string;
  value: number;
  annotation?: string;
  tone?: 'accent' | 'neutral';
  className?: string;
}

export const ProgressBarBlock = ({ label, value, annotation, tone = 'accent', className }: ProgressBarBlockProps) => {
  return (
    <div className={`space-y-2 ${className ?? ''}`.trim()}>
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm font-medium text-gray-700">{label}</div>
        {annotation ? <div className="text-sm font-medium text-gray-900">{annotation}</div> : null}
      </div>
      <ProgressBar value={value} tone={tone} />
    </div>
  );
};
