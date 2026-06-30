import type { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import Spinner from './Spinner.tsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  fullWidth?: boolean;
}

export default function Button({
  children,
  isLoading,
  variant = 'primary',
  fullWidth,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center btn-neo focus:outline-none';
  
  const variants = {
    primary: 'text-gray-900 bg-[#3B82F6]', // Bright blue
    secondary: 'text-gray-900 bg-[#FBBF24]', // Bright yellow
    outline: 'text-gray-900 bg-white hover:bg-gray-50',
    danger: 'text-gray-900 bg-[#EF4444]', // Bright red
  };

  return (
    <button
      className={clsx(
        baseStyles,
        variants[variant],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Spinner className="w-4 h-4 mr-2" />}
      {children}
    </button>
  );
}
