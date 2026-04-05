// lib/data.tsx
"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

export type Holding = {
  name: string;
  type: string;
  invested: number;
  current: number;
  returns: number;
  icon: string;
};

export type Transaction = {
  id: string;
  type: "credit" | "debit";
  description: string;
  amount: number;
  date: string;
  status: "pending" | "success" | "failed";
};

type DataContextType = {
  holdings: Holding[];
  addHolding: (h: Omit<Holding, "returns">) => void;
  balance: number;
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, "id" | "date" | "status">) => void;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [holdings, setHoldings] = useState<Holding[]>([
    { name: "Nifty 50 Index Fund", type: "Mutual Fund", invested: 50000, current: 58430, returns: 16.86, icon: "📈" },
    { name: "HDFC Bank", type: "Equity", invested: 25000, current: 27150, returns: 8.6, icon: "🏦" },
    { name: "Reliance Industries", type: "Equity", invested: 30000, current: 28200, returns: -6.0, icon: "⚡" },
    { name: "Government Bond 2030", type: "Bond", invested: 100000, current: 104200, returns: 4.2, icon: "📜" },
    { name: "Gold ETF", type: "Gold", invested: 20000, current: 23600, returns: 18.0, icon: "🥇" },
  ]);

  const [balance, setBalance] = useState(820000);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: "TXN-8493BCA", type: "credit", description: "Salary", amount: 50000, date: "2024-09-01", status: "success" },
    { id: "TXN-8494DEF", type: "debit", description: "Rent", amount: 20000, date: "2024-09-03", status: "success" },
  ]);

  const addHolding = (h: Omit<Holding, "returns">) => {
    const returns = ((h.current - h.invested) / h.invested) * 100;
    const newHolding: Holding = { ...h, returns };
    setHoldings((prev) => [...prev, newHolding]);
    setBalance((b) => b - h.invested);
  };

  const addTransaction = (t: Omit<Transaction, "id" | "date" | "status">) => {
    const newTxId = "TXN-" + Date.now().toString().slice(-6) + Math.random().toString(36).substring(2, 6).toUpperCase();
    const newTx: Transaction = {
      id: newTxId,
      date: new Date().toISOString().split("T")[0],
      status: "pending",
      ...t,
    };
    setTransactions((prev) => [newTx, ...prev]);
    setBalance((b) => (t.type === "credit" ? b + t.amount : b - t.amount));

    // Simulate real-time processing
    setTimeout(() => {
      setTransactions((prev) =>
        prev.map((tx) => (tx.id === newTxId ? { ...tx, status: "success" } : tx))
      );
    }, 2500);
  };

  return (
    <DataContext.Provider value={{ holdings, addHolding, balance, transactions, addTransaction }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
};
