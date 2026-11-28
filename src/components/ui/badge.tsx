import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-[#C68B2C]',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-[#C68B2C] text-white',
        charcoal:
          'border-transparent bg-[#2B2B2B] text-white',
        amber:
          'border-[#C68B2C]/30 bg-[#C68B2C]/15 text-[#9A6A1D]',
        secondary:
          'border-[#E5E7EB] bg-[#F8F9FA] text-[#2B2B2B]',
        destructive:
          'border-red-200 bg-red-50 text-red-700',
        outline:
          'border-[#E5E7EB] bg-transparent text-[#2B2B2B]',
        success:
          'border-emerald-200 bg-emerald-50 text-emerald-700',
        warning:
          'border-amber-200 bg-amber-50 text-amber-800',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
