"use client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, CheckCircle, Clock, Users, Receipt, SplitSquareHorizontal } from "lucide-react";
import { useData } from "@/lib/data";

const contactsList = [
  { name: "Priya Mehta", avatar: "/contact-priya.png" },
  { name: "Rahul Gupta", avatar: "/contact-rahul.png" },
  { name: "Sunita Rao", avatar: "/contact-sunita.png" },
  { name: "Kiran Joshi", avatar: "/contact-kiran.png" },
  { name: "Vikram Singh", avatar: "/contact-vikram.png" },
];
const contacts = contactsList.map(c => c.name);

export default function TransferPage() {
  const { addTransaction } = useData();
  const [tab, setTab] = useState<"send" | "split">("send");

  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const [splitAmount, setSplitAmount] = useState("");
  const [splitWith, setSplitWith] = useState<string[]>([]);
  const [splitSuccess, setSplitSuccess] = useState(false);

  const toggleSplitContact = (c: string) => {
    setSplitWith(prev => prev.includes(c) ? prev.filter(p => p !== c) : [...prev, c]);
  };

  const perPerson = splitWith.length > 0 && splitAmount ? (Number(splitAmount) / (splitWith.length + 1)).toFixed(2) : "0";

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    addTransaction({
      type: "debit",
      description: `Transfer to ${to}`,
      amount: Number(amount)
    });
    setLoading(false);
    setSent(true);
  };

  const handleSplit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (splitWith.length === 0 || !splitAmount) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    // When you split a bill, others owe you money. It acts as an expected credit.
    addTransaction({
      type: "credit",
      description: `Split Bill (${splitWith.length} friends)`,
      amount: Number(splitAmount) - Number(perPerson)
    });
    setLoading(false);
    setSplitSuccess(true);
  };

  const resetState = () => {
    setSent(false); setSplitSuccess(false);
    setTo(""); setAmount(""); setNote("");
    setSplitAmount(""); setSplitWith([]);
  };

  if (sent || splitSuccess) {
    return (
      <>
        <DashboardHeader title={sent ? "Transfer" : "Split Bill"} subtitle={sent ? "Send money instantly" : "Shared expense logged"} />
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 border-4 border-green-200">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
            {sent ? "Transfer Successful!" : "Request Sent!"}
          </h3>
          <p className="text-gray-500 font-medium mb-2">
            {sent ? 
              <>₹ {Number(amount).toLocaleString("en-IN")} sent to <strong>{to}</strong></> :
              <>Requested ₹ {Number(perPerson).toLocaleString("en-IN")} from {splitWith.length} friends.</>
            }
          </p>
          {note && <p className="text-sm text-gray-400 italic mb-8">"{note}"</p>}
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={resetState} className="bg-indigo-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-indigo-500/20">
            {sent ? "Make Another Transfer" : "Split Another Bill"}
          </motion.button>
        </motion.div>
      </>
    );
  }

  return (
    <>
      <DashboardHeader title={tab === "send" ? "Transfer" : "Split Bill"} subtitle={tab === "send" ? "Send money instantly to anyone" : "Easily split expenses with friends"} />
      
      <div className="flex gap-4 mb-6 border-b pb-0" style={{ borderColor: "var(--dash-border)" }}>
        <button onClick={() => setTab("send")} className={`pb-2.5 -mb-px font-bold transition flex items-center gap-2 ${tab === "send" ? "dash-text border-b-2 border-indigo-500" : "dash-muted hover:dash-text"}`}><ArrowUpRight className="w-4 h-4"/> Send Money</button>
        <button onClick={() => setTab("split")} className={`pb-2.5 -mb-px font-bold transition flex items-center gap-2 ${tab === "split" ? "dash-text border-b-2 border-indigo-500" : "dash-muted hover:dash-text"}`}><SplitSquareHorizontal className="w-4 h-4"/> Split Bills</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Main Form Area */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="dash-card p-8 rounded-[2rem] shadow-sm border" style={{ borderColor: 'var(--dash-border)' }}>
          {tab === "send" ? (
            <>
              <h3 className="text-xl font-bold dash-text mb-6">New Transfer</h3>
              <form onSubmit={handleTransfer} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold dash-muted mb-2">Recipient Name / UPI ID</label>
                  <input value={to} onChange={e => setTo(e.target.value)} className="w-full px-4 py-3.5 rounded-xl border bg-black/5 dark:bg-white/5 dash-text focus:outline-none focus:ring-2 focus:ring-indigo-500 transition font-medium" style={{ borderColor: 'var(--dash-border)' }} placeholder="e.g. priya@nexbank or 9876543210@upi" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold dash-muted mb-2">Amount (₹)</label>
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} min="1" className="w-full px-4 py-3.5 rounded-xl border bg-black/5 dark:bg-white/5 dash-text focus:outline-none focus:ring-2 focus:ring-indigo-500 transition font-medium" style={{ borderColor: 'var(--dash-border)' }} placeholder="e.g. 5000" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold dash-muted mb-2">Note (optional)</label>
                  <input value={note} onChange={e => setNote(e.target.value)} className="w-full px-4 py-3.5 rounded-xl border bg-black/5 dark:bg-white/5 dash-text focus:outline-none focus:ring-2 focus:ring-indigo-500 transition font-medium" style={{ borderColor: 'var(--dash-border)' }} placeholder="e.g. Rent for April" />
                </div>
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 disabled:opacity-70 mt-4">
                  {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing…</> : <><ArrowUpRight className="w-5 h-5"/> Send Money</>}
                </motion.button>
              </form>
            </>
          ) : (
             <>
              <h3 className="text-xl font-bold dash-text mb-6">Split with Friends</h3>
              <form onSubmit={handleSplit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold dash-muted mb-2">Total Expense (₹)</label>
                  <input type="number" value={splitAmount} onChange={e => setSplitAmount(e.target.value)} min="1" className="w-full px-4 py-3.5 rounded-xl border border-indigo-500/30 bg-indigo-500/5 text-indigo-500 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 transition text-2xl" placeholder="₹0.00" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold dash-muted mb-3 flex items-center gap-2"><Users className="w-4 h-4"/> Select friends to split with</label>
                  <div className="flex flex-wrap gap-2">
                    {contacts.map((c, i) => (
                       <button key={i} type="button" onClick={() => toggleSplitContact(c)} className={`px-4 py-2 rounded-full text-xs font-semibold transition border ${splitWith.includes(c) ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/20' : 'bg-black/5 dark:bg-white/5 dash-muted hover:dash-text border-transparent'}`}>
                          {c}
                       </button>
                    ))}
                  </div>
                </div>
                {splitWith.length > 0 && splitAmount && (
                    <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center">
                        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-1">Everyone owes you</span>
                        <span className="text-3xl font-black text-emerald-500">₹{perPerson}</span>
                        <span className="text-xs font-medium text-emerald-600/70 dark:text-emerald-400/80 mt-2">({splitWith.length} friends + You)</span>
                    </div>
                )}
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading || splitWith.length === 0} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 disabled:opacity-70 mt-4">
                  {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing…</> : <><Receipt className="w-5 h-5"/> Request Payments</>}
                </motion.button>
              </form>
            </>
          )}
        </motion.div>

        {/* Quick Contacts */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="dash-card p-8 rounded-[2rem] shadow-sm border" style={{ borderColor: 'var(--dash-border)' }}>
          <h3 className="text-xl font-bold dash-text mb-6">Quick Contacts</h3>
          <div className="space-y-3">
            {contacts.map((c, i) => (
               <motion.button key={i} whileHover={{ x: 6 }} whileTap={{ scale: 0.98 }} onClick={() => tab === "send" ? setTo(c) : toggleSplitContact(c)} className={`w-full flex items-center gap-4 p-4 rounded-xl transition text-left group border ${tab === "split" && splitWith.includes(c) ? 'bg-indigo-500/5 border-indigo-500/30' : 'hover:bg-black/5 dark:hover:bg-white/5 border-transparent'}`}>
                <img src={contactsList[i]?.avatar} alt={c} className={`w-11 h-11 rounded-full object-cover flex-shrink-0 transition-all ${tab === "split" && splitWith.includes(c) ? 'ring-2 ring-indigo-500 ring-offset-2' : ''}`} />
                <div>
                  <p className={`font-semibold transition-colors ${tab === "split" && splitWith.includes(c) ? 'text-indigo-500' : 'dash-text group-hover:text-indigo-500'}`}>{c}</p>
                  <p className="text-xs dash-muted">{tab === "send" ? "Tap to send money" : "Tap to include in split"}</p>
                </div>
              </motion.button>
            ))}
          </div>
          <div className="mt-6 bg-amber-50 dark:bg-amber-500/10 rounded-xl p-4 border border-amber-100 dark:border-amber-500/20 flex gap-3">
            <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700 dark:text-amber-500 font-medium">Transfers are usually instant via UPI. Splits push requests immediately.</p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
