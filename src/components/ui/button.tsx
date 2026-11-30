import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-re9-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-[#C68B2C] text-white shadow-sm hover:bg-[#B07922]',
        charcoal:
          'bg-[#2B2B2B] text-white shadow-sm hover:bg-[#1E1E1E]',
        destructive:
          'bg-red-600 text-white shadow-sm hover:bg-red-700',
        outline:
          'border border-[#E5E7EB] bg-[#FFFFFF] text-[#2B2B2B] shadow-sm hover:border-[#C68B2C] hover:bg-[#F8F9FA]',
        secondary:
          'bg-[#F8F9FA] text-[#2B2B2B] border border-[#E5E7EB] hover:bg-[#E5E7EB]/60',
        ghost:
          'text-[#2B2B2B] hover:bg-[#2B2B2B]/5 hover:text-[#1E1E1E]',
        link:
          'text-[#C68B2C] underline-offset-4 hover:underline hover:text-[#B07922] active:scale-100',
      },
      size: {
        default: 'h-11 px-4 py-2',
        sm: 'h-9 rounded-lg px-3.5 text-xs',
        lg: 'h-12 rounded-lg px-6 text-sm',
        icon: 'h-10 w-10 sm:h-9 sm:w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
