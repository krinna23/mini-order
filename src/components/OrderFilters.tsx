
import type { OrderFilter } from "@/types/order";

interface OrderFiltersProps {
  activeFilter: OrderFilter;
  onFilterChange: (filter: OrderFilter) => void;
}

export default function OrderFilters({
  activeFilter,
  onFilterChange,
}: OrderFiltersProps) {
  const filters: OrderFilter[] = ["All", "New", "Cancelled"];

  return (
    <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-semibold text-[#202421]">
        Filter orders
      </p>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            aria-pressed={activeFilter === filter}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? "bg-[#202421] text-white shadow-sm"
                : "border border-[#EAE8E1] bg-white text-[#858780] hover:bg-[#F7F6F2]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </section>
  );
}
