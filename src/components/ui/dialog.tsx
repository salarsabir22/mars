"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
  side?: "center" | "end" | "full";
  closeLabel?: string;
  /** Accessible name, when the visible heading is not a DialogTitle itself. */
  title?: string;
  hideClose?: boolean;
};

const sideClasses: Record<NonNullable<DialogContentProps["side"]>, string> = {
  center:
    "inset-2 m-auto h-fit max-h-[calc(100dvh-1rem)] w-[min(96vw,42rem)] anim-dialog sm:inset-4",
  end: "inset-y-0 end-0 h-full w-[min(100vw,27rem)] anim-sheet",
  full: "inset-0 h-dvh w-full anim-sheet",
};

export function DialogContent({
  className,
  children,
  side = "center",
  closeLabel = "Close",
  title,
  hideClose = false,
  ...props
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="anim-overlay fixed inset-0 z-50 bg-overlay" />
      <DialogPrimitive.Content
        className={cn(
          "fixed z-50 overflow-y-auto border border-rule bg-paper text-ink",
          side === "center" ? "rounded-lg p-6 shadow-lift" : "p-0",
          sideClasses[side],
          className,
        )}
        {...props}
      >
        <DialogPrimitive.Title className="sr-only">
          {title ?? closeLabel}
        </DialogPrimitive.Title>
        {children}
        {hideClose ? null : (
          <DialogPrimitive.Close
            aria-label={closeLabel}
            className="absolute end-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-sm text-slate transition-colors duration-[120ms] hover:bg-lichen hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
