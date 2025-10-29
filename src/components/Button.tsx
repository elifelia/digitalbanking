import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  invert?: boolean;
};

const sizeMap = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2 text-sm rounded-lg',
  lg: 'px-5 py-2.5 text-base rounded-xl'
};

export default function Button({
  className = '',
  variant = 'primary',
  size = 'md',
  invert = false,
  ...props
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-primary-400 disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary: invert
      ? 'bg-white text-ink hover:bg-white/90'
      : 'bg-primary-500 text-white hover:bg-primary-400',
    secondary: 'bg-white/10 text-white hover:bg-white/15',
    ghost: 'bg-transparent text-white hover:bg-white/10'
  } as const;

  return (
    <button className={`${base} ${variants[variant]} ${sizeMap[size]} ${className}`} {...props} />
  );
}


