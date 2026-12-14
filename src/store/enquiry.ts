import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Plant, SpecType } from "@/lib/catalogue/types";
import {
  emptyDetails,
  lineSignature,
  type EnquiryDetails,
  type EnquiryLine,
  type SpecValues,
} from "@/lib/enquiry-types";
import { newId } from "@/lib/record";
import type { SpecKey } from "@/lib/specs";
import { slugify } from "@/lib/utils";

type Snapshot = {
  lines: EnquiryLine[];
  details: EnquiryDetails;
  label: string;
};

export type EnquiryState = {
  /** Sent with every hand-off so repeat sends update one dashboard record. */
  enquiryId: string;
  lines: EnquiryLine[];
  details: EnquiryDetails;
  step: 1 | 2 | 3;
  history: Snapshot[];
  lastAction: string | null;
  addPlant: (plant: Plant, qty?: number, specs?: SpecValues) => void;
  addPlants: (entries: Array<{ plant: Plant; qty?: number; specs?: SpecValues }>) => void;
  addCustomPlant: (input: {
    name: string;
    specType: SpecType;
    qty?: number;
    note?: string;
  }) => void;
  setQty: (id: string, qty: number) => void;
  adjustQty: (id: string, delta: number) => void;
  setSpec: (id: string, key: SpecKey, value: string) => void;
  setNote: (id: string, note: string) => void;
  removeLine: (id: string) => void;
  duplicateLine: (id: string) => void;
  /** Same plant, empty size fields, inserted after the original. */
  addSize: (id: string) => void;
  moveLine: (id: string, direction: -1 | 1) => void;
  clear: () => void;
  undo: () => void;
  setDetails: (patch: Partial<EnquiryDetails>) => void;
  setStep: (step: 1 | 2 | 3) => void;
};

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `line-${Math.random().toString(36).slice(2)}-${Date.now()}`;
}

function lineFromPlant(plant: Plant, qty: number, specs: SpecValues = {}): EnquiryLine {
  return {
    id: uid(),
    plantId: plant.id,
    name: plant.name,
    botanical: plant.botanical,
    ...(plant.commonName ? { commonName: plant.commonName } : {}),
    code: plant.code,
    category: plant.category,
    specType: plant.specType,
    qty: Math.max(1, Math.round(qty)),
    specs: { ...specs },
  };
}

const HISTORY_LIMIT = 20;

export const useEnquiryStore = create<EnquiryState>()(
  persist(
    (set, get) => {
      const snapshot = (label: string): Snapshot[] => {
        const { lines, details } = get();
        return [
          ...get().history.slice(-(HISTORY_LIMIT - 1)),
          {
            lines: lines.map((line) => ({ ...line, specs: { ...line.specs } })),
            details: { ...details },
            label,
          },
        ];
      };

      return {
        enquiryId: newId(),
        lines: [],
        details: { ...emptyDetails },
        step: 1,
        history: [],
        lastAction: null,

        addPlant: (plant, qty = 1, specs = {}) => {
          const history = snapshot(`${plant.name} added`);
          set((state) => {
            const signature = lineSignature(plant.id, specs);
            const existing = state.lines.find(
              (line) => lineSignature(line.plantId, line.specs) === signature,
            );
            if (existing) {
              return {
                lines: state.lines.map((line) =>
                  line.id === existing.id
                    ? { ...line, qty: Math.min(9999, line.qty + Math.max(1, qty)) }
                    : line,
                ),
                history,
                lastAction: `${plant.name} quantity updated`,
              };
            }
            return {
              lines: [...state.lines, lineFromPlant(plant, qty, specs)],
              history,
              lastAction: `${plant.name} added`,
            };
          });
        },

        addPlants: (entries) => {
          if (entries.length === 0) return;
          const history = snapshot(`${entries.length} lines added`);
          set((state) => {
            const lines = [...state.lines];
            for (const entry of entries) {
              const qty = Math.max(1, entry.qty ?? 1);
              const specs = entry.specs ?? {};
              const signature = lineSignature(entry.plant.id, specs);
              const existingIndex = lines.findIndex(
                (line) => lineSignature(line.plantId, line.specs) === signature,
              );
              if (existingIndex >= 0) {
                const existing = lines[existingIndex];
                if (existing) {
                  lines[existingIndex] = {
                    ...existing,
                    qty: Math.min(9999, existing.qty + qty),
                  };
                }
              } else {
                lines.push(lineFromPlant(entry.plant, qty, specs));
              }
            }
            return { lines, history, lastAction: `${entries.length} lines added` };
          });
        },

        addCustomPlant: ({ name, specType, qty = 1, note }) => {
          const history = snapshot(`${name} added`);
          set((state) => ({
            lines: [
              ...state.lines,
              {
                id: uid(),
                plantId: `custom-${slugify(name)}-${Date.now()}`,
                name,
                botanical: name,
                specType,
                qty: Math.max(1, qty),
                specs: {},
                custom: true,
                ...(note ? { note } : {}),
              },
            ],
            history,
            lastAction: `${name} added as a custom plant`,
          }));
        },

        setQty: (id, qty) => {
          const clean = Math.max(
            1,
            Math.min(9999, Math.round(Number.isFinite(qty) ? qty : 1)),
          );
          const history = snapshot("Quantity changed");
          set((state) => ({
            lines: state.lines.map((line) =>
              line.id === id ? { ...line, qty: clean } : line,
            ),
            history,
            lastAction: "Quantity changed",
          }));
        },

        adjustQty: (id, delta) => {
          const line = get().lines.find((item) => item.id === id);
          if (!line) return;
          if (line.qty + delta < 1) {
            get().removeLine(id);
            return;
          }
          const history = snapshot("Quantity changed");
          set((state) => ({
            lines: state.lines.map((item) =>
              item.id === id
                ? { ...item, qty: Math.min(9999, Math.max(1, item.qty + delta)) }
                : item,
            ),
            history,
            lastAction: "Quantity changed",
          }));
        },

        setSpec: (id, key, value) => {
          set((state) => ({
            lines: state.lines.map((line) =>
              line.id === id ? { ...line, specs: { ...line.specs, [key]: value } } : line,
            ),
          }));
        },

        setNote: (id, note) => {
          set((state) => ({
            lines: state.lines.map((line) => (line.id === id ? { ...line, note } : line)),
          }));
        },

        removeLine: (id) => {
          const line = get().lines.find((item) => item.id === id);
          const history = snapshot(`${line?.name ?? "Line"} removed`);
          set((state) => ({
            lines: state.lines.filter((item) => item.id !== id),
            history,
            lastAction: `${line?.name ?? "Line"} removed`,
          }));
        },

        duplicateLine: (id) => {
          const line = get().lines.find((item) => item.id === id);
          if (!line) return;
          const history = snapshot(`${line.name} line duplicated`);
          set((state) => {
            const index = state.lines.findIndex((item) => item.id === id);
            const copy: EnquiryLine = {
              ...line,
              id: uid(),
              specs: { ...line.specs },
              qty: line.qty,
            };
            const lines = [...state.lines];
            lines.splice(index + 1, 0, copy);
            return { lines, history, lastAction: `${line.name} line duplicated` };
          });
        },

        addSize: (id) => {
          const line = get().lines.find((item) => item.id === id);
          if (!line) return;
          const history = snapshot(`${line.name} size added`);
          set((state) => {
            const index = state.lines.findIndex((item) => item.id === id);
            const copy: EnquiryLine = {
              ...line,
              id: uid(),
              specs: {},
              note: undefined,
            };
            const lines = [...state.lines];
            lines.splice(index + 1, 0, copy);
            return { lines, history, lastAction: `${line.name} size added` };
          });
        },

        moveLine: (id, direction) => {
          const history = snapshot("Line moved");
          set((state) => {
            const index = state.lines.findIndex((item) => item.id === id);
            const next = index + direction;
            if (index < 0 || next < 0 || next >= state.lines.length) return state;
            const lines = [...state.lines];
            const moved = lines[index];
            const target = lines[next];
            if (!moved || !target) return state;
            lines[index] = target;
            lines[next] = moved;
            return { lines, history, lastAction: "Line moved" };
          });
        },

        clear: () => {
          const history = snapshot("Enquiry cleared");
          set({
            enquiryId: newId(),
            lines: [],
            details: { ...emptyDetails },
            step: 1,
            history,
            lastAction: "Enquiry cleared",
          });
        },

        undo: () => {
          const { history } = get();
          const previous = history[history.length - 1];
          if (!previous) return;
          set({
            lines: previous.lines,
            details: previous.details,
            history: history.slice(0, -1),
            lastAction: `Undone: ${previous.label}`,
          });
        },

        setDetails: (patch) => {
          set((state) => ({ details: { ...state.details, ...patch } }));
        },

        setStep: (step) => set({ step }),
      };
    },
    {
      name: "mars-enquiry",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        enquiryId: state.enquiryId,
        lines: state.lines,
        details: state.details,
        step: state.step,
      }),
    },
  ),
);
