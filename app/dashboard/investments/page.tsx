"use client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Plus, ChevronRight, Zap, Target } from "lucide-react";
import { useData } from "@/lib/data";

const smartPicks = [
  { name: "AI Global Innovation Fund", type: "ETF", expectedReturn: "18.5%", risk: "High", icon: "🤖", invested: 15000, current: 15300 },
  { name: "Green Energy Bonds 2028", type: "Bond", expectedReturn: "6.2%", risk: "Low", icon: "🌱", invested: 50000, current: 50100 },
  { name: "Next-Gen Fintech Equity", type: "Equity", expectedReturn: "12.4%", risk: "Medium", icon: "💳", invested: 25000, current: 25000 },
];

export default function InvestmentsPage() {
  const { holdings, addHolding } = useData();

  const totalInvested = holdings.reduce((a, h) => a + h.invested, 0);
  const totalCurrent = holdings.reduce((a, h) => a + h.current, 0);
  const totalReturns = totalInvested > 0 ? (((totalCurrent - totalInvested) / totalInvested) * 100).toFixed(2) : "0.00";

  return (
    <>
      <DashboardHeader title="Investments" subtitle="Grow your wealth intelligently" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <motion.div whileHover={{ y: -3 }} className="bg-indigo-500/10 border border-indigo-500/20 p-5 rounded-[1.5rem]">
          <p className="dash-muted text-sm font-medium mb-1">Total Invested</p>
          <h3 className="text-2xl font-bold dash-text">₹ {totalInvested.toLocaleString("en-IN")}</h3>
          <p className="text-xs dash-muted mt-1">Across all assets</p>
        </motion.div>
        <motion.div whileHover={{ y: -3 }} className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-[1.5rem]">
          <p className="dash-muted text-sm font-medium mb-1">Current Value</p>
          <h3 className="text-2xl font-bold dash-text">₹ {totalCurrent.toLocaleString("en-IN")}</h3>
          <p className="text-xs text-emerald-500 font-semibold mt-1">+₹ {(totalCurrent - totalInvested).toLocaleString("en-IN")}</p>
        </motion.div>
        <motion.div whileHover={{ y: -3 }} className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-[1.5rem]">
          <p className="dash-muted text-sm font-medium mb-1">Total Returns</p>
          <h3 className="text-2xl font-bold text-emerald-500">+{totalReturns}%</h3>
          <p className="text-xs dash-muted mt-1">Overall portfolio</p>
        </motion.div>
      </div>

      <div className="dash-card rounded-[1.5rem] shadow-sm border overflow-hidden transition-colors" style={{ borderColor: "var(--dash-border)" }}>
        <div className="px-5 py-4 border-b flex justify-between items-center" style={{ borderColor: "var(--dash-border)" }}>
          <h3 className="font-bold dash-text">Your Holdings</h3>
          <motion.button whileTap={{ scale: 0.96 }} className="flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition" onClick={() => {
            const newHolding = {
              name: "New Index Fund",
              type: "Mutual Fund",
              invested: 10000,
              current: 11000,
              icon: "📈",
            };
            addHolding(newHolding);
          }}>
            <Plus className="w-4 h-4" /> Add Investment
          </motion.button>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--dash-border)" }}>
          {holdings.map((h, i) => (
            <motion.div key={i} whileHover={{ backgroundColor: "var(--dash-hover)" }} className="flex items-center justify-between px-5 py-4 cursor-pointer group transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center text-xl flex-shrink-0">
                  {h.icon || (h as any).emoji || "📈"}
                </div>
                <div>
                  <p className="font-bold dash-text text-sm group-hover:text-indigo-500 transition-colors">{h.name}</p>
                  <p className="text-[10px] dash-muted font-medium">{h.type} • Invested ₹{h.invested.toLocaleString("en-IN")}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold dash-text text-sm">₹ {h.current.toLocaleString("en-IN")}</p>
                <div className={`flex items-center justify-end gap-0.5 text-xs font-semibold ${h.returns >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                  {h.returns >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {h.returns >= 0 ? "+" : ""}{(h.returns || 0).toFixed(2)}%
                </div>
              </div>
              <ChevronRight className="w-4 h-4 dash-muted ml-3 group-hover:text-indigo-500 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>

      <h3 className="font-bold dash-text mt-8 mb-4 px-1 flex items-center gap-2"><Zap className="w-5 h-5 text-indigo-500" /> AI Smart Picks</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {smartPicks.map((pick, i) => (
          <motion.div key={i} whileHover={{ y: -3 }} className="dash-card p-5 rounded-[1.5rem] shadow-sm border transition-colors relative overflow-hidden group" style={{ borderColor: "var(--dash-border)" }}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-bl-[100px] -z-10 group-hover:bg-indigo-500/10 transition-colors" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-xl flex-shrink-0">{pick.icon}</div>
              <div>
                <h4 className="font-bold dash-text text-sm group-hover:text-indigo-500 transition-colors">{pick.name}</h4>
                <p className="text-[10px] dash-muted font-medium">{pick.type} • {pick.risk} Risk</p>
              </div>
            </div>
            <div className="flex items-end justify-between mb-5">
              <div>
                <p className="dash-muted text-[10px] font-semibold mb-0.5">Expected Return</p>
                <p className="font-bold text-emerald-500 flex items-center gap-1"><TrendingUp className="w-3 h-3"/> {pick.expectedReturn}</p>
              </div>
              <div className="text-right">
                <p className="dash-muted text-[10px] font-semibold mb-0.5">Min. Inv.</p>
                <p className="font-bold dash-text text-sm">₹{pick.invested.toLocaleString("en-IN")}</p>
              </div>
            </div>
            <motion.button whileTap={{ scale: 0.96 }} onClick={() => addHolding(pick)} className="w-full py-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-indigo-600 hover:text-white dash-text font-semibold text-sm transition-colors flex items-center justify-center gap-2">
              <Target className="w-4 h-4"/> Invest Now
            </motion.button>
          </motion.div>
        ))}
      </div>
    </>
  );
}
