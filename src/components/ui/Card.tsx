import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glow?: boolean;
}

export const Card = ({ children, className, glow = false, ...props }: CardProps) => {
  return (
    <div 
      className={cn(
        "bg-card/80 backdrop-blur-md border border-border-main rounded-xl p-6 relative overflow-hidden",
        glow && "before:absolute before:inset-0 before:-z-10 before:bg-primary/5 before:blur-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
