"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn("border-b border-rule", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex min-h-12 flex-1 items-start justify-between gap-4 py-3 text-start text-[15px] font-medium text-ink transition-colors duration-[120ms] hover:text-signal-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
          className,
        )}
        {...props}
      >
        {children}
        <Plus
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 group-data-[state=open]:hidden"
          strokeWidth={1.5}
        />
        <Minus
          aria-hidden="true"
          className="mt-0.5 hidden h-4 w-4 shrink-0 group-data-[state=open]:block"
          strokeWidth={1.5}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className={cn("overflow-hidden pb-4 text-[15px] text-slate", className)}
      {...props}
    >
      {children}
    </AccordionPrimitive.Content>
  );
}
