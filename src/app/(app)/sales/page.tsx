import { salesOrders } from "@/lib/mockData";

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Sales Flow</h2>
          <p className="text-sm text-gray-500 mt-1">
            Sales orders, invoices, and pricing rules
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          + Create Sales Order
        </button>
      </div>

      {/* Pricing Rules */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-700 mb-3">Pricing Rules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="border border-gray-100 rounded-lg p-3">
            <p className="font-medium text-gray-700">Bulk Discount</p>
            <p className="text-gray-500 mt-1">5% off orders above ₦5,000</p>
          </div>
          <div className="border border-gray-100 rounded-lg p-3">
            <p className="font-medium text-gray-700">Loyalty Discount</p>
            <p className="text-gray-500 mt-1">3% off for returning pharmacies</p>
          </div>
          <div className="border border-gray-100 rounded-lg p-3">
            <p className="font-medium text-gray-700">Seasonal Promo</p>
            <p className="text-gray-500 mt-1">10% off selected products in Q2</p>
          </div>
        </div>
      </div>

      {/* Sales Orders Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-700">Sales Orders</h3>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-left text-gray-500">
              <th className="px-4 py-3 font-medium">Sales Order ID</th>
              <th className="px-4 py-3 font-medium">Linked Order</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium text-right">Total (₦)</th>
              <th className="px-4 py-3 font-medium">Invoice</th>
              <th className="px-4 py-3 font-medium">Actions</th>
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
                  {s.invoiceGenerated ? (
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">
                      Generated
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs font-medium">
                      Pending
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {!s.invoiceGenerated && (
                    <button className="text-blue-600 hover:underline text-xs font-medium">
                      Generate Invoice
                    </button>
                  )}
                  {s.invoiceGenerated && (
                    <button className="text-gray-500 hover:underline text-xs font-medium">
                      Download Invoice
                    </button>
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
