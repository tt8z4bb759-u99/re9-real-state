import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[96px] w-full rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#2B2B2B] placeholder:text-[#666666]/60 transition-colors focus-visible:outline-none focus-visible:border-[#C68B2C] focus-visible:ring-2 focus-visible:ring-[#C68B2C]/20 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
