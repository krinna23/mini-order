
interface DashboardHeaderProps {
  onAddOrder: () => void;
}

export default function DashboardHeader({
  onAddOrder,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D97757] text-white">
            <span className="text-lg font-bold">O</span>
          </div>

          <span className="text-xl font-bold tracking-wider text-[#202421]">
            ORDRA.
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#202421]">
          Orders
        </h1>

        <p className="mt-1 text-sm text-[#858780]">
          Manage and track your customer orders.
        </p>
      </div>

      <button
        onClick={onAddOrder}
        className="flex items-center justify-center gap-2 rounded-xl bg-[#D97757] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C56849] focus:outline-none focus:ring-2 focus:ring-[#D97757] focus:ring-offset-2"
      >
        <span className="text-lg">+</span>
        Add Order
      </button>
    </header>
  );
}
