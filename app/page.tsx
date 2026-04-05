"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BriefcaseBusiness, ShieldCheck, Zap, Lock, Globe, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth";

const trustItems = [
  { icon: ShieldCheck, text: "256-bit Military-Grade Encryption" },
  { icon: Lock, text: "RBI Compliant & SEBI Registered" },
  { icon: Zap, text: "Instant UPI & IMPS Transfers" },
  { icon: Globe, text: "20 Lakh+ Trusted Users Across India" },
];

export default function SplashPage() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    const v = parseInt(localStorage.getItem("nexbank_visits") || "0") + 1;
    localStorage.setItem("nexbank_visits", v.toString());
    setVisits(v);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(timer); return 100; }
        return p + 2;
      });
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 30) setPhase(1);
    if (progress >= 60) setPhase(2);
    if (progress >= 90) setPhase(3);
    if (progress >= 100 && isAuthenticated) {
      setTimeout(() => router.push("/dashboard"), 400);
    }
  }, [progress, router, isAuthenticated]);

  const handleLogin = () => {
    if (login("arjun.sharma@nexbank.in", "password123")) {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#050510] flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px]" />
        <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px]" />
        <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.08, 0.15, 0.08] }} transition={{ duration: 6, repeat: Infinity, delay: 2 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 text-center max-w-lg mx-auto px-6">
        {/* Visit Counter */}
        {visits > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white/10 text-white/80 text-xs px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">
            Total Portal Visits: <strong className="text-white">{visits.toLocaleString()}</strong>
          </motion.div>
        )}

        {/* Logo */}
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", duration: 0.8 }} className="inline-flex items-center gap-4 mb-10">
          <div className="p-4 bg-indigo-500/20 rounded-2xl border border-indigo-500/30">
            <BriefcaseBusiness className="w-10 h-10 text-indigo-400" />
          </div>
          <div className="text-left">
            <h1 className="text-4xl font-bold text-white">Nex<span className="text-indigo-400">Bank</span></h1>
            <p className="text-indigo-300/60 text-sm font-medium tracking-widest uppercase">Automated Banking</p>
          </div>
        </motion.div>

        {/* Loading text vs Login button */}
        <div className="h-20 flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            {progress < 100 && (
              <motion.p key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-white/60 font-medium text-lg">
                {phase === 0 && "Initializing secure connection…"}
                {phase === 1 && "Verifying encryption protocols…"}
                {phase === 2 && "Loading your financial portal…"}
                {phase === 3 && "Ready to connect."}
              </motion.p>
            )}
            {progress >= 100 && (
              <motion.button key="loginbtn" onClick={handleLogin} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-indigo-600 text-white font-bold text-lg px-8 py-3.5 rounded-xl shadow-lg shadow-indigo-500/30 flex items-center gap-2 group">
                Access Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Progress bar */}
        {progress < 100 && (
          <div className="w-full max-w-xs mx-auto mb-12">
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 rounded-full" style={{ width: `${progress}%` }} transition={{ duration: 0.1 }} />
            </div>
            <p className="text-indigo-300/50 text-xs font-mono mt-3">{progress}%</p>
          </div>
        )}

        {/* Trust badges */}
        <div className="grid grid-cols-2 gap-3 mt-12">
          {trustItems.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: i <= phase ? 1 : 0.3, y: 0 }} transition={{ delay: i * 0.3, duration: 0.5 }} className="flex items-center gap-3 text-left px-4 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <item.icon className="w-5 h-5 text-indigo-400 flex-shrink-0" />
              <span className="text-xs text-white/70 font-medium">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
