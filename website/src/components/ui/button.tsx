import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[color,background-color,border-color,box-shadow,scale] duration-[160ms] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
  {
    variants: {
      variant: {
        primary: "bg-forest text-on-forest shadow-soft hover:bg-forest-hover",
        lime: "bg-lime text-on-lime shadow-soft hover:bg-on-deep",
        onDeep:
          "border border-deep-rule bg-transparent text-on-deep hover:border-on-deep-muted hover:bg-deep-raised",
        secondary: "border border-ink bg-transparent text-ink hover:bg-lichen",
        quiet: "text-ink hover:bg-lichen",
        soft: "bg-lichen text-forest hover:bg-forest hover:text-on-forest",
        link: "text-ink underline decoration-rule decoration-1 underline-offset-4 hover:decoration-signal-text",
        danger: "border border-danger bg-transparent text-danger hover:bg-danger-bg",
      },
      size: {
        default: "min-h-11 px-5 text-sm",
        sm: "min-h-9 px-3 text-[13px]",
        lg: "min-h-13 px-7 text-[15px]",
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
