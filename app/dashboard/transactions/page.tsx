"use client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { motion } from "framer-motion";
import { useState } from "react";
import { Search, Filter, ArrowDownRight, ArrowUpRight, Download, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useData } from "@/lib/data";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function TransactionsPage() {
  const { transactions } = useData();
  const [filter, setFilter] = useState<"All" | "Income" | "Expense">("All");
  const [search, setSearch] = useState("");

  const filtered = transactions.filter(t =>
    (filter === "All" || (filter === "Income" ? t.type === "credit" : t.type === "debit")) &&
    (t.description.toLowerCase().includes(search.toLowerCase()))
  );

  const downloadCSV = () => {
    const headers = ["ID", "Date", "Description", "Type", "Amount", "Status"];
    const rows = filtered.map(t => [t.id, t.date, t.description, t.type, t.amount, t.status]);
    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "Statement.csv"; link.click();
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("NexBank Transaction Statement", 14, 15);
    autoTable(doc, {
      head: [["ID", "Date", "Description", "Type", "Amount", "Status"]],
      body: filtered.map(t => [t.id, t.date, t.description, t.type.toUpperCase(), `${t.type==="credit"?"+":"-"}INR ${t.amount}`, t.status.toUpperCase()]),
      startY: 20,
    });
    doc.save("Statement.pdf");
  };

  return (
    <>
      <DashboardHeader title="Transactions" subtitle="Your complete payment history" />
      <div className="flex gap-3 mb-6 justify-end">
        <motion.button whileHover={{ y: -2 }} onClick={downloadCSV} className="flex items-center gap-2 bg-white dark:bg-[#1a1b2e] border text-sm font-semibold px-4 py-2 rounded-xl shadow-sm hover:border-indigo-200 transition-colors" style={{ borderColor: 'var(--dash-border)' }}>
          <Download className="w-4 h-4 dash-muted" /> CSV
        </motion.button>
        <motion.button whileHover={{ y: -2 }} onClick={downloadPDF} className="flex items-center gap-2 bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition">
          <Download className="w-4 h-4" /> PDF Statement
        </motion.button>
      </div>
      <div className="dash-card rounded-[1.5rem] shadow-sm border overflow-hidden transition-colors" style={{ borderColor: "var(--dash-border)" }}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b" style={{ borderColor: "var(--dash-border)" }}>
          <div className="flex gap-2">
            {(["All", "Income", "Expense"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl font-semibold text-xs transition ${filter === f ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : "bg-black/5 dark:bg-white/5 dash-muted hover:dash-text"}`}>{f}</button>
            ))}
          </div>
          <label className="flex items-center gap-2 dash-card border rounded-xl px-3 py-2 w-full sm:w-56 transition-colors" style={{ borderColor: "var(--dash-border)" }}>
            <Search className="w-4 h-4 dash-muted" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" className="bg-transparent text-sm dash-text outline-none w-full font-medium" />
          </label>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--dash-border)" }}>
          {filtered.length === 0 && (
            <div className="py-16 text-center dash-muted font-medium"><Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />No transactions found.</div>
          )}
          {filtered.map((t) => {
            return (
              <motion.div key={t.id} whileHover={{ backgroundColor: "var(--dash-hover)" }} className="flex items-center justify-between px-5 py-3.5 cursor-pointer transition-colors group">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === "credit" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"} flex-shrink-0`}>
                    {t.type === "credit" ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                       <p className="font-bold dash-text text-sm group-hover:text-indigo-500 transition-colors">{t.description}</p>
                       {t.status === "pending" && <span className="flex items-center gap-1 text-[9px] bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded font-bold"><Clock className="w-3 h-3" /> PENDING</span>}
                       {t.status === "success" && <span className="flex items-center gap-1 text-[9px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded font-bold"><CheckCircle2 className="w-3 h-3" /> SUCCESS</span>}
                       {t.status === "failed" && <span className="flex items-center gap-1 text-[9px] bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded font-bold"><XCircle className="w-3 h-3" /> FAILED</span>}
                    </div>
                    <p className="text-[10px] dash-muted font-medium flex items-center gap-2">
                      <span>{t.type === "credit" ? "Income" : "Expense"}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                      <span className="font-mono">{t.id}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`font-bold text-sm ${t.status === "pending" ? "text-amber-500" : t.type === "credit" ? "text-emerald-500" : "dash-text"}`}>
                      {t.status === "pending" ? "" : t.type === "credit" ? "+" : ""}₹{Math.abs(t.amount).toLocaleString("en-IN")}
                  </p>
                  <p className="text-[10px] dash-muted">{t.date}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}
