import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm text-[#2B2B2B] placeholder:text-[#666666]/60 transition-[border-color,box-shadow,background-color] duration-150 ease-re9-out file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#2B2B2B] hover:border-[#2B2B2B]/30 focus-visible:outline-none focus-visible:border-[#C68B2C] focus-visible:ring-2 focus-visible:ring-[#C68B2C]/25 disabled:cursor-not-allowed disabled:opacity-50',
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
