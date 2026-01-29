import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div
      className={`rounded-xl border border-gray-100 bg-white p-6 shadow-sm ${
        className ?? ''
      }`.trim()}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  title: string;
  description?: string;
  right?: ReactNode;
}

export const CardHeader = ({ title, description, right }: CardHeaderProps) => {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-base font-semibold text-gray-900">{title}</div>
        {description ? (
          <div className="mt-1 text-sm text-gray-600">{description}</div>
        ) : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
};

interface CardSectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export const CardSection = ({ title, children, className }: CardSectionProps) => {
  return (
    <section className={`${className ?? ''}`.trim()}>
      {title ? <div className="mb-2 text-sm font-medium text-gray-700">{title}</div> : null}
      {children}
    </section>
  );
};
