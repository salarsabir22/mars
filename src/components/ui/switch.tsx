"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

/*
 * shadcn's switch, in this palette: a pill track with the thumb centred by the
 * track's own flex box. The thumb travels 18 px (36 - 16 - 2), so it keeps a
 * 2 px inset on both ends instead of hugging one corner.
 */
export function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-[120ms] data-[state=checked]:bg-forest data-[state=unchecked]:bg-rule focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:cursor-not-allowed disabled:opacity-45",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="pointer-events-none block h-4 w-4 rounded-full bg-paper transition-transform duration-[120ms] data-[state=checked]:translate-x-[1.125rem] data-[state=unchecked]:translate-x-0.5" />
    </SwitchPrimitive.Root>
  );
}
