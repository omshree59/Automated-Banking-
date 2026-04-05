"use client";
import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen dash-bg font-sans overflow-hidden selection:bg-indigo-200/50">
      <DashboardSidebar />
      <div className="flex-1 overflow-y-auto px-6 lg:px-10 pb-12">
        {children}
      </div>
    </div>
  );
}
