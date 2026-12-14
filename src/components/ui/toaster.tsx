"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-center"
      closeButton={false}
      duration={5000}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-md !border !border-rule !bg-paper !text-ink !font-sans !text-[14px] !shadow-lift",
          description: "!text-slate",
          actionButton:
            "!rounded-full !bg-forest !text-on-forest !font-mono !text-[11px]",
          cancelButton:
            "!rounded-sm !border !border-rule !bg-paper !text-ink !font-mono !text-[11px]",
        },
      }}
    />
  );
}
