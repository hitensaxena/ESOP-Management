import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'text';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = ({ variant = 'secondary', className, ...props }: ButtonProps) => {
  const base =
    'inline-flex items-center justify-center text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-gray-900 text-white hover:bg-gray-800 border border-gray-900 px-4 py-2 rounded-lg',
    secondary: 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 px-4 py-2 rounded-lg',
    text: 'bg-transparent text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg',
  };

  return <button className={`${base} ${variants[variant]} ${className ?? ''}`.trim()} {...props} />;
};
