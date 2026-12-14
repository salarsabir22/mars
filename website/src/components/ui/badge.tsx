import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] uppercase leading-4 tracking-[0.06em]",
  {
    variants: {
      variant: {
        native: "border-transparent bg-sand text-sand-ink",
        outline: "border-rule text-slate",
        plain: "border-transparent text-slate",
        count: "num border-transparent bg-forest text-on-forest tracking-normal",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

export type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
