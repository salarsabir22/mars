import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors duration-[120ms] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
  {
    variants: {
      variant: {
        primary: "bg-forest text-on-forest hover:bg-forest-hover",
        secondary: "border border-ink bg-transparent text-ink hover:bg-lichen",
        quiet: "text-ink hover:bg-lichen",
        link: "text-ink underline decoration-rule decoration-1 underline-offset-4 hover:decoration-signal-text",
        danger: "border border-danger bg-transparent text-danger hover:bg-danger-bg",
      },
      size: {
        default: "min-h-11 px-4 text-sm",
        sm: "min-h-9 px-3 text-[13px]",
        lg: "min-h-12 px-6 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
