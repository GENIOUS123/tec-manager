import Link from "next/link";
import { orders } from "@/lib/mockData";
import { notFound } from "next/navigation";

const statusColor: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  accepted: "bg-blue-100 text-blue-700",
  rejected: "bg-red-100 text-red-600",
  dispatched: "bg-green-100 text-green-700",
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href="/orders" className="text-sm text-blue-600 hover:underline">
          ← Back to Orders
        </Link>
        <div className="flex items-center gap-4 mt-2">
          <h2 className="text-2xl font-bold text-gray-800">
            Order {order.id}
          </h2>
          <span
            className={`px-3 py-1 rounded text-xs font-medium capitalize ${
              statusColor[order.status] ?? ""
            }`}
          >
            {order.status}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {order.pharmacy} · {order.date}
        </p>
      </div>

      {/* Order Items */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-700">Order Items</h3>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-left text-gray-500">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium text-right">Qty</th>
              <th className="px-4 py-3 font-medium text-right">Unit Price (₦)</th>
              <th className="px-4 py-3 font-medium text-right">Subtotal (₦)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {order.items.map((item) => (
              <tr key={item.productId}>
                <td className="px-4 py-3 text-gray-800">{item.productName}</td>
                <td className="px-4 py-3 text-right">
                  <input
                    type="number"
                    defaultValue={item.qty}
                    min={1}
                    className="w-20 border border-gray-300 rounded px-2 py-1 text-sm text-right focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </td>
                <td className="px-4 py-3 text-right">{item.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-medium">
                  {(item.qty * item.price).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-gray-200 bg-gray-50">
            <tr>
              <td colSpan={3} className="px-4 py-3 text-right font-semibold text-gray-700">
                Total
              </td>
              <td className="px-4 py-3 text-right font-bold text-gray-900">
                ₦{order.total.toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Actions */}
      {order.status === "pending" && (
        <div className="flex gap-3">
          <button className="px-5 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
            ✓ Accept Order
          </button>
          <button className="px-5 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-colors">
            ✗ Reject Order
          </button>
          <button className="px-5 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}
