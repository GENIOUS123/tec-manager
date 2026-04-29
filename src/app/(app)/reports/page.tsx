import { stockEntries, orders, dispatches, salesOrders } from "@/lib/mockData";

export default function ReportsPage() {
  const totalSales = salesOrders.reduce((a, s) => a + s.total, 0);
  const totalStock = stockEntries.reduce((a, s) => a + s.qty, 0);
  const dispatchedCount = dispatches.filter(
    (d) => d.status === "dispatched"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Reports</h2>
        <p className="text-sm text-gray-500 mt-1">
          Sales, inventory, and dispatch analytics
        </p>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm font-medium text-gray-500">Total Sales Revenue</p>
          <p className="text-3xl font-bold text-green-600 mt-1">
            ₦{totalSales.toLocaleString()}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm font-medium text-gray-500">Total Stock Units</p>
          <p className="text-3xl font-bold text-blue-600 mt-1">
            {totalStock.toLocaleString()}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm font-medium text-gray-500">Dispatched Orders</p>
          <p className="text-3xl font-bold text-purple-600 mt-1">
            {dispatchedCount}
          </p>
        </div>
      </div>

      {/* Sales Report */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-700">Sales Report</h3>
          <button className="text-sm text-blue-600 hover:underline">
            Export CSV
          </button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-left text-gray-500">
              <th className="px-4 py-3 font-medium">Sales Order</th>
              <th className="px-4 py-3 font-medium">Order Ref</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium text-right">Total (₦)</th>
              <th className="px-4 py-3 font-medium">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {salesOrders.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-blue-600">{s.id}</td>
                <td className="px-4 py-3 text-gray-600">{s.orderId}</td>
                <td className="px-4 py-3 text-gray-500">{s.date}</td>
                <td className="px-4 py-3 text-right font-medium text-gray-800">
                  {s.total.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${s.invoiceGenerated ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {s.invoiceGenerated ? "Generated" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Inventory Report */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-700">Inventory Report</h3>
          <button className="text-sm text-blue-600 hover:underline">
            Export CSV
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
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {stockEntries.map((s) => (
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dispatch Report */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-700">Dispatch Report</h3>
          <button className="text-sm text-blue-600 hover:underline">
            Export CSV
          </button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-left text-gray-500">
              <th className="px-4 py-3 font-medium">Dispatch ID</th>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Pharmacy</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {dispatches.map((d) => (
              <tr key={d.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-blue-600">{d.id}</td>
                <td className="px-4 py-3 text-gray-600">{d.orderId}</td>
                <td className="px-4 py-3 text-gray-700">{d.pharmacy}</td>
                <td className="px-4 py-3 text-gray-500">{d.date}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                    d.status === "dispatched" ? "bg-green-100 text-green-700" :
                    d.status === "packed" ? "bg-blue-100 text-blue-700" :
                    "bg-yellow-100 text-yellow-700"
                  }`}>
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Orders Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-700 mb-3">Order Status Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          {(["pending", "accepted", "rejected", "dispatched"] as const).map(
            (status) => {
              const count = orders.filter((o) => o.status === status).length;
              return (
                <div key={status} className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{count}</p>
                  <p className="text-gray-500 capitalize mt-1">{status}</p>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}
