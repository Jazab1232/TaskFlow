"use client";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useSidebarStore } from "@/lib/zustandStore";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isOpen } = useSidebarStore();

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className={`flex flex-col flex-1 transition-all duration-300 ${isOpen ? "ml-64" : "ml-20"}`}>
        <Header />
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
