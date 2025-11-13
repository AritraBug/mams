import { Link, useLocation } from "react-router-dom";
import {
  BarChart2,
  ShoppingCart,
  Shuffle,
  Target,
} from "lucide-react";

export default function Layout({ children, role }) {
  const { pathname } = useLocation();

  const nav = [
    { name: "Dashboard", icon: <BarChart2 size={18} />, path: "/dashboard" },
    { name: "Purchases", icon: <ShoppingCart size={18} />, path: "/purchases" },
    { name: "Transfers", icon: <Shuffle size={18} />, path: "/transfers" },
    { name: "Assignments", icon: <Target size={18} />, path: "/assignments" },
  ];

  return (
    <div className="flex h-screen bg-[#1c1f1c] text-[#e2e8d5]">

      {/* Sidebar */}
      <aside className="w-64 bg-[#212421] border-r border-gray-700 p-6 flex flex-col shadow-xl">
        <h1 className="text-3xl font-bold text-[#c8b46a] mb-10 tracking-wide">
          ⚔️ MAMS
        </h1>

        <nav className="space-y-4 text-lg">
          {nav.map((i) => (
            <Link
              key={i.path}
              to={i.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition 
                ${pathname === i.path ? "bg-[#2f362f] text-[#c9f0c5]" : "hover:bg-[#2b302b]"}`}
            >
              {i.icon}
              {i.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-8 text-sm opacity-75">
          Role: <span className="font-bold text-[#6a994e]">{role}</span>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="bg-[#1a1d1a] px-6 py-4 border-b border-gray-700 shadow-md">
          <h2 className="text-2xl font-bold tracking-wide">
            Military Asset Management System
          </h2>
        </header>

        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>

    </div>
  );
}
