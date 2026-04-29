import Link from "next/link";
import { orders } from "@/lib/mockData";

const statusColor: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  accepted: "bg-blue-100 text-blue-700",
  rejected: "bg-red-100 text-red-600",
  dispatched: "bg-green-100 text-green-700",
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Order Management</h2>
        <p className="text-sm text-gray-500 mt-1">
          Incoming orders from pharmacies
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-gray-600">
              <th className="px-4 py-3 font-medium">Order ID</th>
              <th className="px-4 py-3 font-medium">Pharmacy</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Items</th>
              <th className="px-4 py-3 font-medium text-right">Total (₦)</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-blue-600">
                  <Link href={`/orders/${o.id}`} className="hover:underline">
                    {o.id}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-700">{o.pharmacy}</td>
                <td className="px-4 py-3 text-gray-500">{o.date}</td>
                <td className="px-4 py-3 text-gray-500">{o.items.length}</td>
                <td className="px-4 py-3 text-right font-medium text-gray-800">
                  {o.total.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                      statusColor[o.status] ?? ""
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/orders/${o.id}`}
                    className="text-blue-600 hover:underline text-xs font-medium mr-3"
                  >
                    View
                  </Link>
                  {o.status === "pending" && (
                    <>
                      <button className="text-green-600 hover:underline text-xs font-medium mr-2">
                        Accept
                      </button>
                      <button className="text-red-500 hover:underline text-xs font-medium">
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
