import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export type CardProps = React.ComponentProps<"div"> & { asChild?: boolean };

/**
 * A rounded panel on paper with a hairline rule and a soft shadow.
 * `asChild` keeps the element the caller needs (the catalogue cards are list
 * items), so the styling never forces a wrapper div into a list.
 */
export function Card({ className, asChild = false, ...props }: CardProps) {
  const Component = asChild ? Slot : "div";
  return (
    <Component
      className={cn(
        "flex min-w-0 flex-col rounded-lg border border-rule bg-paper shadow-soft",
        className,
      )}
      {...props}
    />
  );
}
