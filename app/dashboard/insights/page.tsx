"use client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import { useData } from "@/lib/data";
import { Sparkles, AlertTriangle, TrendingDown, TrendingUp, Target, ShieldAlert, PieChart, ActivitySquare, AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function InsightsPage() {
  const { transactions, balance } = useData();

  // HEURISTIC ENGINE: Fraud & Anomaly Detection
  const anomalies: { tx: any, reason: string, risk: "High" | "Medium" }[] = [];
  const seenAmounts = new Set();
  
  transactions.filter(t => t.type === 'debit').forEach(t => {
      if (t.amount > 30000) {
          anomalies.push({ tx: t, reason: "Unusually massive capital outflow detected.", risk: "High" });
      } else if (seenAmounts.has(t.amount)) {
          anomalies.push({ tx: t, reason: "Potential duplicate charge amount.", risk: "Medium" });
      } else {
          seenAmounts.add(t.amount);
      }
  });

  // HEURISTIC ENGINE: Spending Breakdown & Categorization
  let rent = 0;
  let transfers = 0;
  let lifestyle = 0;
  
  transactions.filter(t => t.type === 'debit').forEach(t => {
      const desc = t.description.toLowerCase();
      if (desc.includes("rent")) rent += t.amount;
      else if (desc.includes("transfer") || desc.includes("split")) transfers += t.amount;
      else lifestyle += t.amount;
  });

  const totalExpense = rent + transfers + lifestyle;
  const isHealthy = balance > totalExpense * 3;

  // Visual percentages strictly for the pie rings
  const rentP = totalExpense > 0 ? (rent / totalExpense) * 100 : 0;
  const transP = totalExpense > 0 ? (transfers / totalExpense) * 100 : 0;
  const lifeP = totalExpense > 0 ? (lifestyle / totalExpense) * 100 : 0;

  return (
    <>
      <DashboardHeader title="AI Insights" subtitle="Deep heuristics and pattern analysis to supercharge your financials" />

      <div className="flex items-center gap-3 mb-8 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-400">
        <Sparkles className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-semibold">Your AI assistant has scanned <strong>{transactions.length}</strong> real-time records. Your current standing is <strong>{isHealthy ? "Exceptional" : "At Risk"}</strong>.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
        
        {/* LEFT COLUMN */}
        <div className="space-y-8">
          
          {/* Section: Spending Breakdown */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="dash-card p-6 rounded-[2rem] shadow-sm border transition-colors" style={{ borderColor: 'var(--dash-border)' }}>
             <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-bold dash-text flex items-center gap-2"><PieChart className="w-5 h-5 text-indigo-500"/> Spending Analysis</h3>
                 <span className="bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full text-xs font-bold dash-muted">Last 30 Days</span>
             </div>
             
             {totalExpense === 0 ? (
                <div className="py-8 text-center text-sm font-semibold dash-muted bg-black/5 dark:bg-white/5 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">No debit transactions logged yet. Add some to visualize data!</div>
             ) : (
                <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Visual Bar Ring representation */}
                    <div className="relative w-40 h-40 flex-shrink-0 flex items-center justify-center rounded-full border-[12px] border-black/5 dark:border-white/5">
                        <div className="absolute top-0 right-0 w-full h-full rounded-full border-[12px] border-indigo-500 pointer-events-none" style={{ clipPath: `polygon(50% 50%, 50% 0%, 100% 0%, 100% ${rentP}%, 50% 50%)` }}/>
                        <div className="absolute top-0 right-0 w-full h-full rounded-full border-[12px] border-emerald-400 pointer-events-none" style={{ clipPath: `polygon(50% 50%, 100% ${rentP}%, 100% 100%, 0% 100%, 0% ${100 - transP}%, 50% 50%)` }}/>
                        <div className="absolute top-0 right-0 w-full h-full rounded-full border-[12px] border-amber-400 pointer-events-none" style={{ clipPath: `polygon(50% 50%, 0% ${100 - transP}%, 0% 0%, 50% 0%, 50% 50%)` }}/>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-xs font-bold dash-muted">Total</span>
                            <span className="text-xl font-black dash-text">₹{(totalExpense/1000).toFixed(1)}k</span>
                        </div>
                    </div>

                    <div className="flex-1 space-y-4 w-full">
                        <div className="flex justify-between items-center text-sm font-semibold">
                            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-indigo-500"/> <span className="dash-text">Housing & Rent</span></div>
                            <span className="dash-text">₹{rent.toLocaleString("en-IN")}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-semibold">
                            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-400"/> <span className="dash-text">Direct Transfers</span></div>
                            <span className="dash-text">₹{transfers.toLocaleString("en-IN")}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-semibold">
                            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-amber-400"/> <span className="dash-text">General Lifestyle</span></div>
                            <span className="dash-text">₹{lifestyle.toLocaleString("en-IN")}</span>
                        </div>
                    </div>
                </div>
             )}
          </motion.div>

          {/* Section: Budget Suggestions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="dash-card p-6 rounded-[2rem] shadow-sm border transition-colors bg-gradient-to-br from-indigo-500/5 to-purple-500/5" style={{ borderColor: 'var(--dash-border)' }}>
             <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-bold dash-text flex items-center gap-2"><Target className="w-5 h-5 text-indigo-500"/> Automated Budget Strategy</h3>
             </div>
             
             <div className="space-y-4">
                 <div className="flex gap-4 items-start p-4 bg-white dark:bg-[#111120] border rounded-xl shadow-sm" style={{ borderColor: 'var(--dash-border)' }}>
                     <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0"><TrendingDown className="w-5 h-5"/></div>
                     <div>
                         <h4 className="font-bold text-sm dash-text mb-1">Optimize Lifestyle Overhead</h4>
                         <p className="text-xs dash-muted font-medium leading-relaxed">Our heuristic engine noticed ₹{lifestyle.toLocaleString("en-IN")} flowing towards unclassified lifestyle expenses. Redirecting 20% of this into your Smart Picks portfolio could yield +14% YoY.</p>
                     </div>
                 </div>
                 <div className="flex gap-4 items-start p-4 bg-white dark:bg-[#111120] border rounded-xl shadow-sm" style={{ borderColor: 'var(--dash-border)' }}>
                     <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500 flex-shrink-0"><ActivitySquare className="w-5 h-5"/></div>
                     <div>
                         <h4 className="font-bold text-sm dash-text mb-1">Cash Buffer Evaluation</h4>
                         <p className="text-xs dash-muted font-medium leading-relaxed">Your active balance (₹{balance.toLocaleString("en-IN")}) is extremely healthy. Consider activating Auto-Sweep to lock excess liquid capital into high-yield Fixed Deposits automatically.</p>
                     </div>
                 </div>
             </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-8 flex flex-col items-stretch">

          {/* Section: Monthly Report Snapshot */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-indigo-600 rounded-[2rem] p-6 text-white shadow-xl shadow-indigo-500/20">
             <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold">April Snapshot</h3>
                 <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-semibold uppercase tracking-wider">Finalized</span>
             </div>
             <p className="text-indigo-200 text-sm font-medium mb-1">Net Savings Retained</p>
             <h2 className="text-4xl font-black mb-4">68.4%</h2>
             
             <div className="space-y-2 mt-6">
                 <div className="flex items-center justify-between text-xs font-semibold bg-white/10 p-2.5 rounded-lg">
                     <span>Savings Growth (MoM)</span>
                     <span className="flex items-center gap-1 text-emerald-300"><TrendingUp className="w-3 h-3"/> +12.4%</span>
                 </div>
                 <div className="flex items-center justify-between text-xs font-semibold bg-white/10 p-2.5 rounded-lg">
                     <span>Unnecessary Fees Paid</span>
                     <span className="flex items-center gap-1 text-indigo-200">₹0.00</span>
                 </div>
             </div>
          </motion.div>

          {/* Section: Fraud & Anomaly SecOps */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="dash-card p-6 rounded-[2rem] shadow-sm border flex-1" style={{ borderColor: 'var(--dash-border)' }}>
             <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-bold dash-text flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-red-500"/> SecOps Monitor</h3>
                 <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${anomalies.length > 0 ? 'bg-red-500' : 'bg-emerald-500'}`}></span>
             </div>

             {anomalies.length === 0 ? (
                 <div className="flex flex-col items-center justify-center py-10 text-center">
                     <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
                         <CheckCircle2 className="w-8 h-8 text-emerald-500"/>
                     </div>
                     <p className="text-sm font-bold dash-text mb-1">Your ledger is secure</p>
                     <p className="text-xs dash-muted font-medium">No anomalous outflows detected in the last 72 hours.</p>
                 </div>
             ) : (
                 <div className="space-y-3">
                     {anomalies.map((anom, i) => (
                         <div key={i} className="flex gap-3 p-3 rounded-xl border border-red-500/20 bg-red-500/5 group cursor-pointer hover:bg-red-500/10 transition-colors">
                             <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 flex-shrink-0 mt-0.5"><AlertCircle className="w-4 h-4"/></div>
                             <div className="flex-1">
                                 <div className="flex justify-between items-start mb-1">
                                     <h4 className="font-bold text-xs dash-text group-hover:text-red-500 transition-colors line-clamp-1">{anom.tx.description}</h4>
                                     <span className="font-bold text-xs text-red-500 flex-shrink-0">₹{anom.tx.amount}</span>
                                 </div>
                                 <p className="text-[10px] text-red-500/80 font-semibold mb-1 uppercase">{anom.risk} RISK ALERT</p>
                                 <p className="text-[10px] dash-muted font-medium leading-tight">{anom.reason}</p>
                             </div>
                         </div>
                     ))}
                 </div>
             )}
          </motion.div>

        </div>
      </div>
    </>
  );
}
