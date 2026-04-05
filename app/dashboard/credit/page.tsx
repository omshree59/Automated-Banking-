"use client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, AlertTriangle, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function CreditScorePage() {
  const [baseScore, setBaseScore] = useState(740);
  const [simulatedOffset, setSimulatedOffset] = useState(0);

  const currentScore = baseScore + simulatedOffset;
  
  const rules = [
    { name: "Miss a 30-day payment", effect: -45 },
    { name: "Take a ₹5,00,000 personal loan", effect: -15 },
    { name: "Clear all credit card debt", effect: 35 },
    { name: "Request a credit limit increase", effect: -5 },
    { name: "Become an authorized user on an old account", effect: 20 },
  ];

  const [toggles, setToggles] = useState(rules.map(() => false));

  const handleToggle = (index: number, effect: number) => {
    const newToggles = [...toggles];
    newToggles[index] = !newToggles[index];
    setToggles(newToggles);
    setSimulatedOffset(prev => prev + (newToggles[index] ? effect : -effect));
  };

  const getScoreColor = (score: number) => {
    if (score >= 750) return "text-emerald-500";
    if (score >= 700) return "text-indigo-500";
    if (score >= 650) return "text-amber-500";
    return "text-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 750) return "Excellent";
    if (score >= 700) return "Good";
    if (score >= 650) return "Fair";
    return "Poor";
  };

  const ringColor = currentScore >= 750 ? "border-emerald-500" : currentScore >= 700 ? "border-indigo-500" : currentScore >= 650 ? "border-amber-500" : "border-red-500";

  return (
    <>
      <DashboardHeader title="Credit Score" subtitle="Simulate specific financial actions to track your credit health" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="dash-card p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center justify-center transition-colors" style={{ borderColor: 'var(--dash-border)' }}>
            <h3 className="text-xl font-bold dash-text mb-8 w-full text-left">Your Score Simulator</h3>
            
            <div className={`w-64 h-64 rounded-full border-[16px] flex flex-col items-center justify-center transition-all duration-500 ${ringColor}`}>
                <span className={`text-6xl font-black ${getScoreColor(currentScore)} transition-colors`}>{currentScore}</span>
                <span className="text-lg font-bold dash-muted mt-2 uppercase tracking-widest">{getScoreLabel(currentScore)}</span>
            </div>

            <div className="mt-8 flex gap-6 text-sm font-semibold dash-muted">
               <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-500"/> Good Standing</span>
               <span className="flex items-center gap-1"><Activity className="w-4 h-4 text-indigo-500"/> Next update in 12 days</span>
            </div>
            
            {simulatedOffset !== 0 && (
                <div className="mt-6 flex items-center justify-between w-full p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                    <p className="font-semibold text-indigo-600 dark:text-indigo-400">Simulated Change</p>
                    <p className={`font-black text-lg ${simulatedOffset > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {simulatedOffset > 0 ? "+" : ""}{simulatedOffset} PTS
                    </p>
                </div>
            )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="dash-card p-8 rounded-[2rem] shadow-sm border border-gray-100 transition-colors" style={{ borderColor: 'var(--dash-border)' }}>
            <h3 className="text-xl font-bold dash-text mb-6">Simulation Scenarios</h3>
            <p className="text-sm dash-muted mb-6">Toggle the scenarios below to see exactly how they would impact your credit rating.</p>

            <div className="space-y-4">
                {rules.map((rule, i) => (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${toggles[i] ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-black/5 dark:bg-white/5 border-transparent hover:border-gray-300 dark:hover:border-gray-600'}`} onClick={() => handleToggle(i, rule.effect)}>
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${toggles[i] ? 'bg-indigo-500 text-white' : 'bg-black/10 dark:bg-white/10 dash-muted'}`}>
                                {toggles[i] ? <ShieldCheck className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            </div>
                            <span className={`font-semibold text-sm ${toggles[i] ? 'text-indigo-600 dark:text-indigo-400' : 'dash-text'}`}>{rule.name}</span>
                        </div>
                        <span className={`font-bold text-sm ${rule.effect > 0 ? 'text-emerald-500' : 'text-red-500'}`}>{rule.effect > 0 ? '+' : ''}{rule.effect}</span>
                    </div>
                ))}
            </div>
            
            <div className="mt-8 bg-amber-50 dark:bg-amber-500/10 rounded-xl p-4 border border-amber-100 dark:border-amber-500/20 flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700 dark:text-amber-500 font-medium">Scores simulated here are estimates based on standard multi-bureau models. Real impact may vary slightly depending on your total credit history length.</p>
            </div>
        </motion.div>
      </div>
    </>
  );
}
