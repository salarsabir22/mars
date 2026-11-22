import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export type CardProps = React.ComponentProps<"div"> & { asChild?: boolean };

/**
 * A sheet of paper, not a floating panel: square corners, one rule, no shadow.
 * `asChild` keeps the element the caller needs (the catalogue cards are list
 * items), so the styling never forces a wrapper div into a list.
 */
export function Card({ className, asChild = false, ...props }: CardProps) {
  const Component = asChild ? Slot : "div";
  return (
    <Component
      className={cn("flex min-w-0 flex-col border border-rule bg-paper", className)}
      {...props}
    />
  );
}
