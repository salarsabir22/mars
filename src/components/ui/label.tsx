"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

export function Label({
  className,
  mono = false,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root> & { mono?: boolean }) {
  return (
    <LabelPrimitive.Root
      className={cn(
        mono ? "mono-label block" : "block text-[13px] font-medium leading-5 text-ink",
        className,
      )}
      {...props}
    />
  );
}
