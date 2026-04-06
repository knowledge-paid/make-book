import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black';

  const variants = {
    primary: 'bg-[#22c55e] text-black hover:bg-[#16a34a] focus:ring-[#22c55e]',
    secondary: 'bg-[#2a2a2a] text-white hover:bg-[#3a3a3a] focus:ring-[#2a2a2a]',
    outline: 'border border-[#2a2a2a] text-[#e5e5e5] hover:bg-[#2a2a2a] focus:ring-[#2a2a2a]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
