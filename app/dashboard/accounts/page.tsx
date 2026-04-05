"use client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Eye, EyeOff, Lock, Unlock, Plus, Wallet, QrCode, ArrowDownToLine, ArrowUpRight, Scan, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useData } from "@/lib/data";

const cards = [
  { id: 1, name: "NexBank Platinum", number: "4532 8901 2345 6789", expiry: "09/28", balance: 820000, limit: 1500000, network: "VISA", gradient: "from-indigo-600 via-violet-600 to-purple-700" },
  { id: 2, name: "NexBank Gold", number: "5412 7534 1234 5678", expiry: "03/27", balance: 150000, limit: 500000, network: "Mastercard", gradient: "from-amber-500 via-orange-500 to-red-500" },
];

export default function AccountsPage() {
  const { balance, addTransaction } = useData();
  const [showNumber, setShowNumber] = useState<number | null>(null);
  const [frozen, setFrozen] = useState<number[]>([]);
  
  const [topUpAmount, setTopUpAmount] = useState("");
  const [loading, setLoading] = useState(false);
  
  // QR State Modal options: 'none', 'show', 'scan'
  const [qrMode, setQrMode] = useState<"none" | "show" | "scan">("none");
  const [qrScanSuccess, setQrScanSuccess] = useState(false);

  const handleTopUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topUpAmount || Number(topUpAmount) <= 0) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    addTransaction({ type: "credit", description: "Wallet Top-up via External Account", amount: Number(topUpAmount) });
    setLoading(false);
    setTopUpAmount("");
  };

  const executeSimulatedScan = async () => {
    setLoading(true);
    // Simulate camera lock-on and transaction ping
    await new Promise(r => setTimeout(r, 1500));
    addTransaction({ type: "debit", description: "QR Payment @ Retail Store", amount: 1450 });
    setLoading(false);
    setQrScanSuccess(true);
    setTimeout(() => {
        setQrScanSuccess(false);
        setQrMode("none");
    }, 2000);
  };

  return (
    <>
      <DashboardHeader title="Wallet & Cards" subtitle="Manage your digital liquidity, balances, and integrations" />
      
      {/* QR MODAL (Animated Overlay Hook) */}
      <AnimatePresence>
        {qrMode !== "none" && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-sm dash-card rounded-[2rem] p-8 border shadow-2xl relative" style={{ borderColor: 'var(--dash-border)' }}>
                    <button onClick={() => setQrMode("none")} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 dash-muted hover:dash-text">✕</button>
                    
                    {qrMode === "show" && (
                        <div className="text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mb-4"><QrCode className="w-8 h-8 text-indigo-500"/></div>
                            <h3 className="text-2xl font-black dash-text mb-2">My UPI QR</h3>
                            <p className="text-xs font-semibold dash-muted mb-8">Scan to send money directly to your NexBank digital wallet.</p>
                            
                            <div className="w-48 h-48 bg-white rounded-2xl border-4 border-indigo-100 flex items-center justify-center p-3 relative overflow-hidden">
                                {/* Visual simulated QR asset */}
                                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500 via-transparent to-transparent"></div>
                                <div className="grid grid-cols-5 grid-rows-5 gap-1 w-full h-full opacity-80">
                                   {Array.from({ length: 25 }).map((_, i) => (
                                     <div key={i} className={`rounded-[2px] ${Math.random() > 0.4 ? 'bg-indigo-900' : 'bg-transparent'}`}></div>
                                   ))}
                                </div>
                            </div>
                            <div className="mt-6 flex items-center justify-center gap-2 text-indigo-500 bg-indigo-500/10 px-4 py-2 rounded-full text-xs font-bold w-full uppercase tracking-widest"><ShieldCheck className="w-4 h-4"/> Certified Secure</div>
                        </div>
                    )}
                    
                    {qrMode === "scan" && (
                         <div className="text-center flex flex-col items-center">
                            {qrScanSuccess ? (
                                <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="flex flex-col items-center gap-4 py-10">
                                   <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center"><CheckCircle2 className="w-10 h-10 text-green-500"/></div>
                                   <h3 className="font-bold text-xl text-green-600 dark:text-green-500">Payment Sent!</h3>
                                </motion.div>
                            ) : (
                                <>
                                    <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4"><Scan className="w-8 h-8 text-emerald-500"/></div>
                                    <h3 className="text-2xl font-black dash-text mb-2">Scan & Pay</h3>
                                    <p className="text-xs font-semibold dash-muted mb-4">Align the merchants QR code within the frame to authorize payment.</p>
                                    
                                    <div className="relative w-56 h-56 bg-black/5 dark:bg-black/40 rounded-2xl border-[3px] border-dashed border-emerald-500/40 flex items-center justify-center overflow-hidden mb-6">
                                        <div className="absolute top-0 w-full h-1 bg-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.8)] animate-[scan_2s_ease-in-out_infinite]" />
                                        <p className="text-emerald-500/30 font-bold text-sm">Simulated Camera Feed</p>
                                    </div>
                                    <motion.button whileTap={{ scale: 0.95 }} disabled={loading} onClick={executeSimulatedScan} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 disabled:opacity-50">
                                         {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Mock Execution @ ₹1,450"}
                                    </motion.button>
                                </>
                            )}
                         </div>
                    )}
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* WALLET INTEGRATION LAYER */}
        <div className="lg:col-span-1 space-y-6">
           <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="dash-card p-6 rounded-[2rem] border shadow-sm relative overflow-hidden" style={{ borderColor: 'var(--dash-border)' }}>
               {/* Ambient Glow */}
               <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
               <div className="flex items-center gap-3 mb-6">
                   <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-indigo-500"><Wallet className="w-6 h-6"/></div>
                   <div>
                       <h3 className="font-bold dash-text">Digital Wallet</h3>
                       <p className="text-xs dash-muted font-medium">Primary Liquidity Node</p>
                   </div>
               </div>
               
               <p className="text-xs font-bold dash-muted uppercase tracking-wider mb-1">Available Funds</p>
               <h2 className="text-4xl font-black dash-text mb-6">₹{balance.toLocaleString("en-IN")}</h2>
               
               <div className="flex gap-2 mb-6">
                   <motion.button onClick={() => setQrMode("show")} whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 p-3 rounded-xl flex flex-col items-center justify-center gap-2 transition">
                       <div className="bg-indigo-500 p-2 rounded-lg text-white shadow-md shadow-indigo-500/20"><QrCode className="w-4 h-4"/></div>
                       <span className="text-[10px] font-bold dash-text">Show QR</span>
                   </motion.button>
                   <motion.button onClick={() => setQrMode("scan")} whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 p-3 rounded-xl flex flex-col items-center justify-center gap-2 transition">
                       <div className="bg-emerald-500 p-2 rounded-lg text-white shadow-md shadow-emerald-500/20"><Scan className="w-4 h-4"/></div>
                       <span className="text-[10px] font-bold dash-text">Scan & Pay</span>
                   </motion.button>
               </div>
               
               <form onSubmit={handleTopUp} className="bg-black/5 dark:bg-[#111120] border rounded-xl p-4 transition-colors" style={{ borderColor: 'var(--dash-border)' }}>
                   <p className="text-xs font-bold dash-text mb-3">Top-Up Wallet Space</p>
                   <div className="flex gap-2">
                       <input type="number" min="1" required value={topUpAmount} onChange={(e) => setTopUpAmount(e.target.value)} placeholder="Amount (₹)" className="flex-1 min-w-0 bg-transparent border-b font-mono font-bold dash-text focus:outline-none focus:border-indigo-500 py-1 transition-colors" style={{ borderColor: 'var(--dash-border)' }} />
                       <motion.button disabled={loading} whileTap={{ scale: 0.9 }} className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition shadow-md shadow-indigo-500/20 disabled:opacity-50 flex items-center justify-center">
                           {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <ArrowDownToLine className="w-4 h-4"/>}
                       </motion.button>
                   </div>
               </form>
           </motion.div>
        </div>

        {/* CREDIT CARDS LAYER */}
        <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cards.map(card => (
                <div key={card.id}>
                  <motion.div whileHover={{ y: -4 }} className="relative overflow-hidden group">
                    <div className={`bg-gradient-to-br ${card.gradient} p-6 rounded-[1.5rem] text-white shadow-xl relative transition-transform duration-500 transform-gpu`}>
                      {/* Ambient highlight texture effect */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
                      
                      {frozen.includes(card.id) && (
                        <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm rounded-[1.5rem] flex items-center justify-center z-10">
                          <div className="text-center"><Lock className="w-8 h-8 mx-auto mb-2 text-white/80" /><p className="font-bold text-sm">Card Frozen</p></div>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-start mb-6">
                        <div><p className="text-white/60 text-xs font-medium">NexBank Virtual</p><p className="font-bold tracking-tight">{card.name}</p></div>
                        <CreditCard className="w-8 h-8 text-white/40 mix-blend-overlay" />
                      </div>
                      
                      <p className="font-mono text-lg tracking-[0.2em] mb-6 drop-shadow-md">
                        {showNumber === card.id ? card.number : "•••• •••• •••• " + card.number.slice(-4)}
                      </p>
                      
                      <div className="flex justify-between items-end">
                        <div><p className="text-white/50 text-[10px] uppercase tracking-wider">Expires</p><p className="font-mono font-bold text-sm">{card.expiry}</p></div>
                        <div><p className="text-white/50 text-[10px] uppercase tracking-wider">Available Liq.</p><p className="font-bold">₹ {card.balance.toLocaleString("en-IN")}</p></div>
                        <p className="font-black text-white/60 text-xl italic pr-2 select-none tracking-tighter mix-blend-overlay">{card.network}</p>
                      </div>
                    </div>
                  </motion.div>

                  <div className="mt-3 flex gap-2">
                    <motion.button whileTap={{ scale: 0.96 }} onClick={() => setShowNumber(showNumber === card.id ? null : card.id)} className="flex-1 flex items-center justify-center gap-1.5 dash-card py-2.5 rounded-xl font-semibold text-xs border transition hover:bg-black/5 dark:hover:bg-white/5" style={{ borderColor: "var(--dash-border)" }}>
                      {showNumber === card.id ? <><EyeOff className="w-3.5 h-3.5" /> Block Trace</> : <><Eye className="w-3.5 h-3.5" /> View PAN</>}
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.96 }} onClick={() => setFrozen(prev => prev.includes(card.id) ? prev.filter(f => f !== card.id) : [...prev, card.id])} className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-semibold text-xs border transition ${frozen.includes(card.id) ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"}`}>
                      {frozen.includes(card.id) ? <><Unlock className="w-3.5 h-3.5" /> Unfreeze Node</> : <><Lock className="w-3.5 h-3.5" /> Freeze Node</>}
                    </motion.button>
                  </div>

                  <div className="mt-3 dash-card p-4 rounded-xl border transition-colors flex items-center justify-between shadow-sm" style={{ borderColor: "var(--dash-border)" }}>
                     <div className="flex-1">
                        <div className="flex justify-between text-[10px] font-bold mb-1.5 uppercase tracking-wide"><span className="dash-muted">Credit Line Utl.</span><span className="dash-text">{Math.round((card.balance / card.limit) * 100)}%</span></div>
                        <div className="w-full bg-black/5 dark:bg-white/5 h-1.5 rounded-full overflow-hidden"><div className="h-1.5 bg-indigo-600 rounded-full transition-all duration-1000" style={{ width: `${(card.balance / card.limit) * 100}%` }} /></div>
                     </div>
                  </div>
                </div>
              ))}
            </div>

            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="w-full flex items-center justify-center gap-2 dash-card border-2 border-dashed border-indigo-500/30 rounded-[1.5rem] p-6 text-indigo-500 font-bold hover:bg-indigo-500/5 transition">
              <Plus className="w-5 h-5" /> Provision New Virtual Card
            </motion.button>
        </div>

      </div>
    </>
  );
}
