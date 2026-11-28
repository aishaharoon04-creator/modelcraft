import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-[16px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-black text-white border-[1.5px] border-black hover:bg-white hover:text-black',
        outline:
          'bg-white text-black border-[1.5px] border-black hover:bg-black hover:text-white',
        ghost:
          'bg-transparent text-black border-[1.5px] border-transparent hover:border-black',
      },
      size: {
        default: 'h-11 px-5 py-2.5 text-[15px]',
        sm: 'h-9 px-3.5 py-1.5 text-[14px] rounded-[12px]',
        lg: 'h-13 px-7 py-3 text-[16px] rounded-[18px]',
        icon: 'h-10 w-10 p-0 rounded-[12px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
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
