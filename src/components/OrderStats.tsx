
interface OrderStatsProps {
  totalOrders: number;
  newOrders: number;
  cancelledOrders: number;
}

export default function OrderStats({
  totalOrders,
  newOrders,
  cancelledOrders,
}: OrderStatsProps) {
  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: "↗",
      description: "All orders received",
      color: "text-[#D97757]",
      background: "bg-[#FDF0EB]",
    },
    {
      title: "New Orders",
      value: newOrders,
      icon: "◷",
      description: "Currently active",
      color: "text-emerald-600",
      background: "bg-emerald-50",
    },
    {
      title: "Cancelled Orders",
      value: cancelledOrders,
      icon: "×",
      description: "Orders cancelled",
      color: "text-rose-600",
      background: "bg-rose-50",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-2xl border border-[#EAE8E1] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#858780]">
              {stat.title}
            </p>

            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl font-bold ${stat.color} ${stat.background}`}
            >
              {stat.icon}
            </div>
          </div>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#202421]">
            {stat.value.toString().padStart(2, "0")}
          </h2>

          <p className="mt-2 text-xs text-[#858780]">
            {stat.description}
          </p>
        </div>
      ))}
    </section>
  );
}
