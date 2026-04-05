"use client";
import { Bell } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { motion } from "framer-motion";
import Link from "next/link";

interface DashboardHeaderProps { title: string; subtitle?: string; }

export function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  const { user } = useAuth();
  return (
    <div className="flex items-center justify-between pt-8 pb-5 mb-6 border-b" style={{ borderColor: "var(--dash-border)" }}>
      <div>
        <h2 className="text-2xl md:text-3xl font-bold dash-text">{title}</h2>
        {subtitle && <p className="dash-muted font-medium mt-1 text-sm">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="relative p-2.5 dash-card rounded-xl shadow-sm border transition" style={{ borderColor: "var(--dash-border)" }}>
          <Bell className="w-5 h-5 dash-muted" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2" style={{ borderColor: "var(--dash-card)" }}></span>
        </motion.button>
        <Link href="/dashboard/settings" className="flex items-center gap-3 group">
          <img src="/avatar.png" alt={user?.name ?? "User"} className="w-10 h-10 rounded-full object-cover border-2 border-transparent group-hover:border-indigo-400 transition shadow-sm" />
          <div className="hidden sm:block">
            <p className="font-bold text-sm dash-text leading-tight">{user?.name}</p>
            <p className="text-xs dash-muted">{user?.plan} Plan</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
