"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/products", label: "Products", icon: "💊" },
  { href: "/inventory", label: "Inventory", icon: "🏭" },
  { href: "/orders", label: "Orders", icon: "📋" },
  { href: "/sales", label: "Sales", icon: "💰" },
  { href: "/dispatch", label: "Dispatch", icon: "🚚" },
  { href: "/search", label: "Search", icon: "🔍" },
  { href: "/reports", label: "Reports", icon: "📈" },
  { href: "/users", label: "Users", icon: "👥" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-blue-900 text-white flex flex-col min-h-screen">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-blue-800">
        <h1 className="text-xl font-bold tracking-wide">TEC Manager</h1>
        <p className="text-xs text-blue-300 mt-0.5">Distributor Portal</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-blue-700 text-white"
                  : "text-blue-200 hover:bg-blue-800 hover:text-white"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-blue-800 text-xs text-blue-400">
        <p>Distributor Admin</p>
        <p className="truncate">admin@tecmanager.com</p>
      </div>
    </aside>
  );
}
