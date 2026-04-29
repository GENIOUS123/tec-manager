import Link from "next/link";
import { warehouses } from "@/lib/mockData";

export default function WarehousesPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/inventory"
            className="text-sm text-blue-600 hover:underline"
          >
            ← Back to Inventory
          </Link>
          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            Warehouse Management
          </h2>
          <p className="text-sm text-gray-500">
            Multi-warehouse support and stock transfers
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          + Add Warehouse
        </button>
      </div>

      <div className="space-y-4">
        {warehouses.map((w) => (
          <div
            key={w.id}
            className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between"
          >
            <div>
              <p className="font-semibold text-gray-800">{w.name}</p>
              <p className="text-sm text-gray-500 mt-0.5">📍 {w.location}</p>
            </div>
            <div className="flex gap-3">
              <button className="px-3 py-1.5 border border-gray-300 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Transfer Stock
              </button>
              <button className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg hover:bg-blue-100 transition-colors">
                View Stock
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Transfer Stock Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h3 className="font-semibold text-gray-700">Transfer Stock Between Warehouses</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              From Warehouse
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
              {warehouses.map((w) => (
                <option key={w.id}>{w.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              To Warehouse
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
              {warehouses.map((w) => (
                <option key={w.id}>{w.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter qty"
            />
          </div>
        </div>
        <button className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Transfer
        </button>
      </div>
    </div>
  );
}
