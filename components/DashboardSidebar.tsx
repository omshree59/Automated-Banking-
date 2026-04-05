"use client";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, ArrowLeftRight, History, CreditCard, TrendingUp, Settings, LogOut, BriefcaseBusiness, ChevronRight, Moon, Sun, Activity, Sparkles } from "lucide-react";
import Link from "next/link";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Transfer", href: "/dashboard/transfer", icon: ArrowLeftRight },
  { name: "Transactions", href: "/dashboard/transactions", icon: History },
  { name: "Accounts & Cards", href: "/dashboard/accounts", icon: CreditCard },
  { name: "Investments", href: "/dashboard/investments", icon: TrendingUp },
  { name: "Credit Score", href: "/dashboard/credit", icon: Activity },
  { name: "AI Insights", href: "/dashboard/insights", icon: Sparkles },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { resolved, setTheme } = useTheme();
  const router = useRouter();

  const toggleTheme = () => setTheme(resolved === "dark" ? "light" : "dark");

  return (
    <div className="w-64 dash-card h-screen flex flex-col justify-between py-6 px-4 border-r flex-shrink-0 sticky top-0 transition-colors">
      <div>
        <Link href="/dashboard" className="flex items-center gap-3 mb-8 px-3 group">
          <div className="p-2 bg-indigo-500/10 rounded-xl group-hover:bg-indigo-500/20 transition">
            <BriefcaseBusiness className="w-6 h-6 text-indigo-500" />
          </div>
          <span className="text-xl font-bold dash-text">Nex<span className="dash-muted font-light">Bank</span></span>
        </Link>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <motion.div key={item.name} whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
                <Link href={item.href} className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${isActive ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : "dash-muted hover:dash-text hover:bg-black/5 dark:hover:bg-white/5"}`}>
                  <div className="flex items-center gap-3"><item.icon className="w-5 h-5" />{item.name}</div>
                  {isActive && <ChevronRight className="w-4 h-4 opacity-60" />}
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>

      <div>
        {user && (
          <div className="mb-3 px-3 py-3 bg-indigo-500/10 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <img src="/avatar.png" alt={user.name} className="w-10 h-10 rounded-full flex-shrink-0 shadow-md shadow-indigo-500/30 object-cover" />
              <div className="min-w-0">
                <p className="font-bold dash-text text-sm truncate">{user.name}</p>
                <p className="text-[10px] dash-muted truncate">{user.email}</p>
              </div>
            </div>
            <span className="inline-block text-[10px] font-bold bg-indigo-600 text-white px-2 py-0.5 rounded-full">{user.plan}</span>
          </div>
        )}
        <div className="space-y-0.5 border-t pt-3" style={{ borderColor: "var(--dash-border)" }}>
          {/* Theme toggle */}
          <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
            <button onClick={toggleTheme} className="flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-sm dash-muted hover:dash-text w-full text-left transition-all hover:bg-black/5 dark:hover:bg-white/5">
              {resolved === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              {resolved === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          </motion.div>
          <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
            <Link href="/dashboard/settings" className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all w-full ${pathname === "/dashboard/settings" ? "bg-indigo-600 text-white" : "dash-muted hover:dash-text hover:bg-black/5 dark:hover:bg-white/5"}`}>
              <Settings className="w-5 h-5" /> Settings
            </Link>
          </motion.div>
          <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
            <button onClick={() => { logout(); router.push("/"); }} className="flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 w-full text-left transition-all">
              <LogOut className="w-5 h-5" /> Log out
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
