import StatCard from "@/components/StatCard";
import { getDashboardStats, orders, dispatches } from "@/lib/mockData";

export default function DashboardPage() {
  const { totalStockValue, pendingOrders, dispatchQueue, totalSales } =
    getDashboardStats();

  const pendingOrdersList = orders.filter((o) => o.status === "pending");
  const dispatchList = dispatches.filter((d) => d.status !== "dispatched");

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">
          Overview of your distributor operations
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total Stock Value"
          value={`₦${totalStockValue.toLocaleString()}`}
          icon="📦"
          color="blue"
        />
        <StatCard
          title="Pending Orders"
          value={pendingOrders}
          icon="⏳"
          color="yellow"
        />
        <StatCard
          title="Dispatch Queue"
          value={dispatchQueue}
          icon="🚚"
          color="green"
        />
        <StatCard
          title="Total Sales"
          value={`₦${totalSales.toLocaleString()}`}
          icon="💰"
          color="green"
        />
      </div>

      {/* Recent Pending Orders */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">
            Pending Orders
          </h3>
          {pendingOrdersList.length === 0 ? (
            <p className="text-sm text-gray-400">No pending orders.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2 font-medium">Order ID</th>
                  <th className="pb-2 font-medium">Pharmacy</th>
                  <th className="pb-2 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pendingOrdersList.map((o) => (
                  <tr key={o.id}>
                    <td className="py-2 text-blue-600 font-medium">{o.id}</td>
                    <td className="py-2">{o.pharmacy}</td>
                    <td className="py-2 text-right">₦{o.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Dispatch Queue */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Dispatch Queue</h3>
          {dispatchList.length === 0 ? (
            <p className="text-sm text-gray-400">Dispatch queue is clear.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2 font-medium">Dispatch ID</th>
                  <th className="pb-2 font-medium">Pharmacy</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dispatchList.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2 text-blue-600 font-medium">{d.id}</td>
                    <td className="py-2">{d.pharmacy}</td>
                    <td className="py-2 capitalize">
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs">
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Flow Overview */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-700 mb-3">Order Flow</h3>
        <div className="flex items-center gap-2 flex-wrap text-sm text-gray-600">
          {[
            "Pharmacy Order",
            "Distributor Accept",
            "Invoice",
            "Dispatch",
            "Delivery",
          ].map((step, i, arr) => (
            <span key={step} className="flex items-center gap-2">
              <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg font-medium">
                {step}
              </span>
              {i < arr.length - 1 && (
                <span className="text-gray-400 font-bold">→</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
