import Link from "next/link";
import { stockEntries, warehouses } from "@/lib/mockData";

export default function InventoryPage() {
  const ninetyDaysFromNow = new Date();
  ninetyDaysFromNow.setDate(ninetyDaysFromNow.getDate() + 90);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Inventory Management
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Track stock levels, batches, and expiry dates
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/inventory/warehouses"
            className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            🏭 Warehouses
          </Link>
          <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            + Add Stock
          </button>
        </div>
      </div>

      {/* Warehouse summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {warehouses.map((w) => {
          const entries = stockEntries.filter((s) => s.warehouse === w.name);
          const totalQty = entries.reduce((a, s) => a + s.qty, 0);
          return (
            <div
              key={w.id}
              className="bg-white border border-gray-200 rounded-xl p-4"
            >
              <p className="font-semibold text-gray-700">{w.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">{w.location}</p>
              <p className="text-2xl font-bold text-blue-700 mt-2">
                {totalQty.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Total units</p>
            </div>
          );
        })}
      </div>

      {/* Stock table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-700">Current Stock</h3>
          <button className="text-sm text-blue-600 hover:underline">
            Adjust Stock
          </button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-left text-gray-500">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Warehouse</th>
              <th className="px-4 py-3 font-medium text-right">Qty</th>
              <th className="px-4 py-3 font-medium">Batch</th>
              <th className="px-4 py-3 font-medium">Expiry</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {stockEntries.map((s) => {
              const expiring =
                new Date(s.expiry) < ninetyDaysFromNow;
              return (
                <tr key={`${s.productId}-${s.warehouse}`} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {s.productName}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{s.warehouse}</td>
                  <td className="px-4 py-3 text-right font-medium">
                    {s.qty.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{s.batch}</td>
                  <td className="px-4 py-3 text-gray-600">{s.expiry}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        expiring
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {expiring ? "Expiring Soon" : "OK"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
