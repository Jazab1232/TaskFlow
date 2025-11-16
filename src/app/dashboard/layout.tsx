import { ReactNode } from "react";
import { SiteHeader } from "@/components/dashboard/SiteHeader";
import AppSidebar from "@/components/dashboard/AppSidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <SiteHeader />

      <div className="flex flex-1">
        <AppSidebar />

        <main className="flex-1 p-4 pl-[90px] pt-[60px]">
          {children}
        </main>
      </div>
    </div>
  );
}
