import { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export const Button = ({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 hover:-translate-y-0.5 active:translate-y-0";
  
  const variants = {
    primary: "bg-primary text-background shadow-[0_0_15px_rgba(0,229,255,0.5)] hover:shadow-[0_0_30px_rgba(0,229,255,0.9)] hover:bg-primary/90 animate-pulse-slow hover:animate-none",
    secondary: "bg-secondary text-text-main hover:bg-secondary/90 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]",
    outline: "border border-primary text-primary hover:bg-primary/10 hover:shadow-[inset_0_0_15px_rgba(0,229,255,0.2),0_0_15px_rgba(0,229,255,0.4)]",
    ghost: "hover:bg-surface hover:text-text-main text-muted"
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 py-2 text-sm",
    lg: "h-12 px-8 text-base"
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};
