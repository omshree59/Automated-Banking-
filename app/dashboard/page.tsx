"use client";
import { motion } from "framer-motion";
import { DashboardHeader } from "@/components/DashboardHeader";
import { ArrowUpRight, ArrowDownRight, Plane, Plus, ChevronDown, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useData } from "@/lib/data";

const barData = [
  { date: "1/1", e: "40%", i: "20%" }, { date: "1/2", e: "80%", i: "30%" },
  { date: "1/3", e: "35%", i: "55%" }, { date: "1/4", e: "10%", i: "65%" },
  { date: "1/5", e: "60%", i: "40%" }, { date: "1/6", e: "15%", i: "25%" },
  { date: "1/7", e: "90%", i: "45%" },
];

const contacts = [
  { name: "Priya\nMehta", initials: "PM", avatar: "/contact-priya.png" },
  { name: "Rahul\nGupta", initials: "RG", avatar: "/contact-rahul.png" },
  { name: "Sunita\nRao", initials: "SR", avatar: "/contact-sunita.png" },
  { name: "Vikram\nSingh", initials: "VS", avatar: "/contact-vikram.png" },
];

export default function DashboardPage() {
  const router = useRouter();
  const { transactions, balance, holdings, addTransaction } = useData();
  const recentTxn = transactions.slice(0, 5);

  const totalSavings = holdings?.reduce((a, h) => a + h.current, 0) || 0;
  
  const baseIncome = 2350000;
  const baseExpenses = 1620000;
  const totalIncome = baseIncome + transactions.filter(t => t.type === "credit").reduce((a, t) => a + t.amount, 0);
  const totalExpenses = baseExpenses + transactions.filter(t => t.type === "debit").reduce((a, t) => a + t.amount, 0);

  return (
    <>
      <DashboardHeader title="Dashboard" subtitle="Welcome back! Here's your financial overview." />

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Left */}
        <div className="flex-1 flex flex-col gap-5 min-w-0">
          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div whileHover={{ y: -4 }} onClick={() => router.push("/dashboard/accounts")} className="dash-card border p-6 rounded-[1.5rem] shadow-sm cursor-pointer group transition-colors" style={{ borderColor: "var(--dash-border)" }}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="dash-muted font-semibold text-sm">Total Balance</h3>
                <span className="flex items-center text-emerald-500 font-bold text-xs bg-emerald-500/10 px-2.5 py-1 rounded-full"><ArrowUpRight className="w-3 h-3 mr-0.5"/> 2.36%</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold dash-text mb-5 group-hover:text-indigo-500 transition-colors">₹ {balance.toLocaleString("en-IN")}</h2>
              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: "var(--dash-border)" }}>
                <div className="flex-1">
                  <div className="flex items-center text-xs mb-0.5"><ArrowUpRight className="w-3 h-3 text-emerald-500 mr-1"/><span className="dash-muted font-semibold">Income</span></div>
                  <p className="font-bold dash-text">₹ {totalIncome.toLocaleString("en-IN")}</p>
                </div>
                <div className="w-px h-8" style={{ background: "var(--dash-border)" }}></div>
                <div className="flex-1 pl-2">
                  <div className="flex items-center text-xs mb-0.5"><ArrowDownRight className="w-3 h-3 text-red-500 mr-1"/><span className="dash-muted font-semibold">Expenses</span></div>
                  <p className="font-bold dash-text">₹ {totalExpenses.toLocaleString("en-IN")}</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -4 }} onClick={() => router.push("/dashboard/investments")} className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 p-6 rounded-[1.5rem] cursor-pointer group transition-colors">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-indigo-500 font-semibold text-sm">Total Savings</h3>
                <span className="flex items-center text-emerald-500 font-bold text-xs bg-emerald-500/10 px-2.5 py-1 rounded-full"><ArrowUpRight className="w-3 h-3 mr-0.5"/> 2.36%</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold dash-text mb-3 group-hover:text-indigo-500 transition-colors">₹ {totalSavings.toLocaleString("en-IN")}</h2>
              <div className="flex items-end gap-1.5 h-14 mt-auto">
                {[30, 40, 25, 45, 60, 50, 85, 40].map((h, i) => (
                  <motion.div key={i} className={`w-full rounded-t ${i === 6 ? "bg-indigo-500" : "bg-indigo-500/20"}`} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.07 }} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Chart */}
          <div className="bg-[#1a1b2e] dark:bg-[#111120] p-6 rounded-[1.5rem]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-bold">Statistics</h3>
              <div className="flex gap-3 items-center">
                <div className="hidden sm:flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-white/60"></span><span className="text-gray-400 text-xs">Expenses</span></div>
                <div className="hidden sm:flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span><span className="text-gray-400 text-xs">Income</span></div>
                <button className="flex items-center gap-1 border border-gray-600 rounded-lg px-2.5 py-1 text-xs text-gray-400 hover:bg-white/5 transition font-medium">Last 7 days <ChevronDown className="w-3 h-3"/></button>
              </div>
            </div>
            <div className="relative h-36 w-full border-b border-gray-700/50">
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-gray-600 font-medium pb-1"><span>3K</span><span>2K</span><span>1K</span><span>0</span></div>
              <div className="w-full flex justify-around pl-7 h-full items-end pb-1">
                {barData.map((d, i) => (
                  <div key={i} className="flex items-end gap-1 w-full justify-center h-full cursor-pointer hover:opacity-80 transition-opacity">
                    <motion.div initial={{ height: 0 }} animate={{ height: d.e }} className="w-2.5 bg-white/50 rounded-t" />
                    <motion.div initial={{ height: 0 }} animate={{ height: d.i }} className="w-2.5 bg-emerald-400 rounded-t" />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-around pl-8 mt-3 text-[10px] font-medium text-gray-600">
              {barData.map(d => <span key={d.date}>{d.date}</span>)}
            </div>
          </div>

          {/* Bottom widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <motion.div whileHover={{ y: -3 }} className="bg-gradient-to-br from-violet-400 to-purple-500 p-5 rounded-[1.5rem] cursor-pointer text-white">
              <h3 className="font-bold mb-0.5">Goals</h3>
              <p className="text-white/70 text-sm mb-4">Summer Vacation</p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0"><Plane className="w-5 h-5" /></div>
                <div className="flex-1">
                  <p className="font-bold text-sm">62% reached</p>
                  <div className="w-full bg-white/20 h-1.5 rounded-full mt-1"><div className="bg-white h-1.5 rounded-full w-[62%]"></div></div>
                  <p className="text-[10px] text-white/60 mt-1">₹1,22,000 of ₹1,96,000</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="bg-gradient-to-br from-amber-300 to-orange-400 p-5 rounded-[1.5rem] cursor-pointer text-gray-900">
              <h3 className="font-bold mb-3">Spending</h3>
              <div className="space-y-2">
                {[["Groceries", "68%"], ["Withdrawal", "20%"], ["Retail", "10%"], ["Leisure", "2%"]].map(([label, w]) => (
                  <div key={label} className="flex items-center gap-2 text-xs font-semibold">
                    <div className="w-12 bg-black/10 h-1.5 rounded-full"><div className="bg-gray-800 h-1.5 rounded-full" style={{ width: w }}></div></div>
                    <span className="w-6">{w}</span>
                    <span className="opacity-70">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} onClick={() => router.push("/dashboard/transfer")} className="bg-[#1a1b2e] dark:bg-[#111120] p-5 rounded-[1.5rem] cursor-pointer text-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm">Quick Transfer</h3>
                <ArrowRight className="w-4 h-4 text-gray-500" />
              </div>
              <div className="flex gap-2 flex-wrap">
                <motion.div 
                  whileTap={{ scale: 0.9 }} 
                  onClick={(e) => { e.stopPropagation(); addTransaction({ type: "credit", description: "Received Payment", amount: 15000 }); }}
                  className="flex flex-col items-center gap-1 cursor-pointer z-10"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition"><Plus className="w-4 h-4" /></div>
                  <span className="text-[9px] text-gray-500 font-medium">Receive</span>
                </motion.div>
                {contacts.map((c, i) => (
                  <motion.div key={i} whileTap={{ scale: 0.9 }} className="flex flex-col items-center gap-1 cursor-pointer">
                    <img src={c.avatar} alt={c.initials} className="w-10 h-10 rounded-full object-cover hover:ring-2 hover:ring-indigo-400 transition" />
                    <span className="text-[9px] text-gray-500 font-medium text-center whitespace-pre-line leading-tight">{c.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right — Transactions */}
        <div className="w-full xl:w-[340px] dash-card rounded-[1.5rem] p-5 shadow-sm border flex-shrink-0 self-start transition-colors" style={{ borderColor: "var(--dash-border)" }}>
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-lg font-bold dash-text">Transactions</h3>
            <button onClick={() => router.push("/dashboard/transactions")} className="text-xs text-indigo-500 font-bold hover:text-indigo-700 transition">View all</button>
          </div>
          <div className="flex gap-4 mb-5 border-b pb-0" style={{ borderColor: "var(--dash-border)" }}>
            {["All", "Expenses", "Income"].map((f, i) => (
              <button key={f} className={`pb-2.5 -mb-px text-xs font-bold transition ${i === 0 ? "dash-text border-b-2 border-indigo-500" : "dash-muted hover:dash-text"}`}>{f}</button>
            ))}
          </div>
          <div className="space-y-4">
            {recentTxn.map((tx) => {
              return (
                <motion.div key={tx.id} whileHover={{ x: 3 }} onClick={() => router.push("/dashboard/transactions")} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === "credit" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"} flex-shrink-0`}>
                      {tx.type === "credit" ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-bold dash-text text-sm group-hover:text-indigo-500 transition-colors">{tx.description}</p>
                      <p className="text-[10px] dash-muted font-medium">{tx.type === "credit" ? "Income" : "Expense"}</p>
                    </div>
                  </div>
                  <div className={`font-bold text-sm flex-shrink-0 ${tx.amount > 0 ? "text-emerald-500" : "dash-text"}`}>
                    {tx.amount > 0 ? "+" : ""}₹{Math.abs(tx.amount).toLocaleString("en-IN")}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
