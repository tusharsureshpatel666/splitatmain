import { useState } from "react";
import type { ComponentType } from "react";
import { Store, Coffee, Building2, Warehouse, Check } from "lucide-react";

export type StoreTypeId = "small" | "cafe" | "company" | "warehouse";

interface StoreTypeOption {
  id: StoreTypeId;
  label: string;
  hint: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
}

const STORE_TYPES: StoreTypeOption[] = [
  { id: "small", label: "Small store", hint: "Up to 500 sq ft", Icon: Store },
  { id: "cafe", label: "Cafe store", hint: "Seating & food-ready", Icon: Coffee },
  { id: "company", label: "Company store", hint: "Brand outlets & showrooms", Icon: Building2 },
  { id: "warehouse", label: "Warehouse store", hint: "Bulk & storage space", Icon: Warehouse },
];

interface StoreTypeFilterProps {
  /** Selected ids (controlled). Omit to let the component manage its own state. */
  value?: StoreTypeId[];
  onChange?: (ids: StoreTypeId[]) => void;
  className?: string;
}

export default function StoreTypeFilter({
  value,
  onChange,
  className = "",
}: StoreTypeFilterProps) {
  const [internal, setInternal] = useState<StoreTypeId[]>([]);
  const selected = value ?? internal;

  const update = (next: StoreTypeId[]) => {
    setInternal(next);
    onChange?.(next);
  };

  const toggle = (id: StoreTypeId) =>
    update(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id]
    );

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-gray-900 sm:text-lg">Store type</h3>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => update([])}
            className="rounded px-1 text-sm text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Clear ({selected.length})
          </button>
        )}
      </div>

      {/* Mobile: single column list. Tablet: 2 columns. Desktop: 4 in a row. */}
      <div
        role="group"
        aria-label="Store type"
        className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:gap-3 lg:grid-cols-4"
      >
        {STORE_TYPES.map(({ id, label, hint, Icon }) => {
          const active = selected.includes(id);
          return (
            <button
              key={id}
              type="button"
              role="checkbox"
              aria-checked={active}
              onClick={() => toggle(id)}
              className={`flex min-h-[56px] w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                active
                  ? "border-blue-700 bg-blue-50"
                  : "border-gray-300 bg-white hover:bg-gray-50"
              }`}
            >
              <Icon
                size={22}
                className={`shrink-0 ${active ? "text-blue-700" : "text-gray-500"}`}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-gray-900">
                  {label}
                </span>
                <span className="block truncate text-xs text-gray-500">{hint}</span>
              </span>
              {active && <Check size={16} className="shrink-0 text-blue-700" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
