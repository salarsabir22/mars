"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useEnquiryStore } from "@/store/enquiry";

const subscribeNothing = () => () => {};

/** False on the server and on the first client render, true after mount. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
}

/**
 * Rehydrates the persisted enquiry after mount, so server HTML and the first
 * client render agree, and keeps tabs in sync through the storage event.
 */
export function StoreHydrator() {
  useEffect(() => {
    void useEnquiryStore.persist.rehydrate();

    const onStorage = (event: StorageEvent) => {
      if (event.key === "mars-enquiry") {
        void useEnquiryStore.persist.rehydrate();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}
