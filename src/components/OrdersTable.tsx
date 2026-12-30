
import type { Order } from "@/types/order";

interface OrdersTableProps {
  orders: Order[];
  onCancelOrder: (orderId: number) => void;
}

export default function OrdersTable({
  orders,
  onCancelOrder,
}: OrdersTableProps) {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-6 py-14 text-center">
        <div className="mb-3 flex justify-center">
          <div className="rounded-full bg-gray-100 p-4">
            <span className="text-3xl">📦</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-800">
          No orders found
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          There are no orders matching this filter.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600">
              Customer
            </th>

            <th className="px-6 py-4 text-sm font-semibold text-gray-600">
              Amount
            </th>

            <th className="px-6 py-4 text-sm font-semibold text-gray-600">
              Status
            </th>

            <th className="px-6 py-4 text-sm font-semibold text-gray-600">
              Date
            </th>

            <th className="px-6 py-4 text-sm font-semibold text-gray-600">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50">

              <td className="px-6 py-4 text-sm font-medium text-gray-800">
                {order.customerName}
              </td>

              <td className="px-6 py-4 text-sm text-gray-700">
                ₹{(order.amount / 100).toFixed(2)}
              </td>

              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    order.status === "New"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {order.status}
                </span>
              </td>

              <td className="px-6 py-4 text-sm text-gray-600">
                {order.date}
              </td>

              <td className="px-6 py-4">
                {order.status === "New" ? (
                  <button
                    onClick={() => onCancelOrder(order.id)}
                    className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                  >
                    Cancel
                  </button>
                ) : (
                  <span className="text-xs text-gray-400">
                    —
                  </span>
                )}
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
