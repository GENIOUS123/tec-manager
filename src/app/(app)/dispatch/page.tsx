import { dispatches } from "@/lib/mockData";

const statusColor: Record<string, string> = {
  packing: "bg-yellow-100 text-yellow-700",
  packed: "bg-blue-100 text-blue-700",
  dispatched: "bg-green-100 text-green-700",
};

export default function DispatchPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Dispatch Management
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Create delivery notes, pack items, and mark dispatched
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          + Create Delivery Note
        </button>
      </div>

      <div className="space-y-4">
        {dispatches.map((d) => (
          <div
            key={d.id}
            className="bg-white border border-gray-200 rounded-xl p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-3">
                  <p className="font-semibold text-gray-800">{d.id}</p>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                      statusColor[d.status] ?? ""
                    }`}
                  >
                    {d.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-0.5">
                  {d.pharmacy} · Order {d.orderId} · {d.date}
                </p>
              </div>
              <div className="flex gap-2">
                {d.status === "packing" && (
                  <button className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors">
                    Mark Packed
                  </button>
                )}
                {d.status === "packed" && (
                  <button className="px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors">
                    Mark Dispatched
                  </button>
                )}
                {d.status === "dispatched" && (
                  <span className="text-xs text-green-600 font-medium">
                    ✓ Delivered
                  </span>
                )}
              </div>
            </div>

            {/* Items */}
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-100">
                  <th className="pb-2 font-medium">Product</th>
                  <th className="pb-2 font-medium text-right">Qty</th>
                  <th className="pb-2 font-medium text-right">Total (₦)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {d.items.map((item) => (
                  <tr key={item.productId}>
                    <td className="py-1.5 text-gray-700">{item.productName}</td>
                    <td className="py-1.5 text-right">{item.qty}</td>
                    <td className="py-1.5 text-right font-medium">
                      {(item.qty * item.price).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
