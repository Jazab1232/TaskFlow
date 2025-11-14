"use client";
import { useSidebarStore } from "@/lib/zustandStore";
import Link from "next/link";
import { LayoutDashboard, MessageSquare, ListChecks, Settings } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Tasks", href: "/tasks", icon: ListChecks },
  { name: "Chats", href: "/chats", icon: MessageSquare },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const { isOpen, toggleSidebar } = useSidebarStore();

  return (
    <aside
      className={`fixed top-0 left-0 h-full bg-blue-700 text-white transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      <div className="flex justify-between items-center p-4 border-b border-blue-500">
        <h1 className={`text-lg font-bold ${!isOpen && "hidden"}`}>FlowNest</h1>
        <button onClick={toggleSidebar}>☰</button>
      </div>

      <nav className="mt-6">
        {navItems.map(({ name, href, icon: Icon }) => (
          <Link
            key={name}
            href={href}
            className="flex items-center gap-3 px-4 py-3 hover:bg-blue-600 transition"
          >
            <Icon size={20} />
            {isOpen && <span>{name}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
