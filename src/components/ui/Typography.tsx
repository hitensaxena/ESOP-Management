import type { HTMLAttributes, ReactNode } from 'react';

interface PageTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export const PageTitle = ({ children, className, ...props }: PageTitleProps) => {
  return (
    <h1 className={`text-xl font-semibold text-gray-900 ${className ?? ''}`.trim()} {...props}>
      {children}
    </h1>
  );
};

interface SectionTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export const SectionTitle = ({ children, className, ...props }: SectionTitleProps) => {
  return (
    <h2 className={`text-base font-semibold text-gray-900 ${className ?? ''}`.trim()} {...props}>
      {children}
    </h2>
  );
};

interface BodyTextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export const BodyText = ({ children, className, ...props }: BodyTextProps) => {
  return (
    <p className={`text-sm text-gray-700 ${className ?? ''}`.trim()} {...props}>
      {children}
    </p>
  );
};

interface MetaTextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export const MetaText = ({ children, className, ...props }: MetaTextProps) => {
  return (
    <p className={`text-xs text-gray-500 ${className ?? ''}`.trim()} {...props}>
      {children}
    </p>
  );
};
