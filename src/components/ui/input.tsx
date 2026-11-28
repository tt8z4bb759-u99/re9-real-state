import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#2B2B2B] placeholder:text-[#666666]/60 transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#2B2B2B] focus-visible:outline-none focus-visible:border-[#C68B2C] focus-visible:ring-2 focus-visible:ring-[#C68B2C]/20 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
