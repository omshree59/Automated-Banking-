"use client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { motion } from "framer-motion";
import { useState } from "react";
import { User, Bell, Lock, Palette, HelpCircle, LogOut, ChevronRight, Shield, Smartphone, Globe, Check } from "lucide-react";

type ThemeOption = "light" | "dark" | "system";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({ sms: true, email: true, push: false, marketing: false });
  const [twoFA, setTwoFA] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaved(false);
    await new Promise(r => setTimeout(r, 600));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button onClick={onChange} className={`relative w-11 h-6 rounded-full transition-colors ${value ? "bg-indigo-600" : "bg-gray-300 dark:bg-gray-600"}`}>
      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${value ? "left-6" : "left-1"}`} />
    </button>
  );

  return (
    <>
      <DashboardHeader title="Settings" subtitle="Manage your account preferences" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="dash-card p-5 rounded-[1.5rem] shadow-sm border text-center transition-colors" style={{ borderColor: "var(--dash-border)" }}>
          <img src="/avatar.png" alt={user?.name ?? "User"} className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-indigo-200 dark:border-indigo-900 shadow-xl shadow-indigo-500/30 object-cover" />
          <h3 className="font-bold dash-text text-lg">{user?.name}</h3>
          <p className="text-sm dash-muted">{user?.email}</p>
          <span className="mt-2 inline-block bg-indigo-600 text-white font-bold text-[10px] px-3 py-1 rounded-full">{user?.plan} Member</span>
          <div className="mt-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-2.5 flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Account Verified & Secured</p>
          </div>
        </motion.div>

        {/* Panels */}
        <div className="lg:col-span-2 space-y-5">

          {/* Profile Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="dash-card p-5 rounded-[1.5rem] shadow-sm border transition-colors" style={{ borderColor: "var(--dash-border)" }}>
            <div className="flex items-center gap-2.5 mb-4"><div className="p-1.5 bg-indigo-500/10 rounded-lg"><User className="w-4 h-4 text-indigo-500" /></div><h3 className="font-bold dash-text text-sm">Profile Information</h3></div>
            <div className="space-y-0">
              {[
                { label: "Full Name", val: user?.name ?? "Arjun Sharma" },
                { label: "Email", val: user?.email ?? "arjun@nexbank.in" },
                { label: "Phone", val: "+91 98765 43210" },
                { label: "Account Number", val: "NX 0012 3456 7890" },
                { label: "IFSC Code", val: "NEXB0001234" },
              ].map((f, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b last:border-0" style={{ borderColor: "var(--dash-border)" }}>
                  <div><p className="text-[10px] dash-muted font-semibold uppercase tracking-wide">{f.label}</p><p className="font-semibold dash-text text-sm mt-0.5">{f.val}</p></div>
                  {i < 3 && <button className="text-indigo-500 text-xs font-bold hover:text-indigo-700 transition">Edit</button>}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="dash-card p-5 rounded-[1.5rem] shadow-sm border transition-colors" style={{ borderColor: "var(--dash-border)" }}>
            <div className="flex items-center gap-2.5 mb-4"><div className="p-1.5 bg-orange-500/10 rounded-lg"><Bell className="w-4 h-4 text-orange-500" /></div><h3 className="font-bold dash-text text-sm">Notifications</h3></div>
            <div className="space-y-3">
              {(Object.entries(notifications) as [keyof typeof notifications, boolean][]).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold dash-text text-sm capitalize">{key === "sms" ? "SMS Alerts" : key === "push" ? "Push Notifications" : key === "email" ? "Email Alerts" : "Marketing Emails"}</p>
                    <p className="text-[10px] dash-muted">{key === "marketing" ? "Promotions & offers" : "Transaction alerts"}</p>
                  </div>
                  <Toggle value={val} onChange={() => setNotifications(n => ({ ...n, [key]: !n[key] }))} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Security */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="dash-card p-5 rounded-[1.5rem] shadow-sm border transition-colors" style={{ borderColor: "var(--dash-border)" }}>
            <div className="flex items-center gap-2.5 mb-4"><div className="p-1.5 bg-red-500/10 rounded-lg"><Lock className="w-4 h-4 text-red-500" /></div><h3 className="font-bold dash-text text-sm">Security</h3></div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div><p className="font-semibold dash-text text-sm">Two-Factor Authentication</p><p className="text-[10px] dash-muted">OTP on every sign in</p></div>
                <Toggle value={twoFA} onChange={() => setTwoFA(v => !v)} />
              </div>
              {[{ label: "Change Password", icon: Lock }, { label: "Linked Devices", icon: Smartphone }, { label: "Login History", icon: Globe }].map((item, i) => (
                <motion.button key={i} whileHover={{ x: 3 }} className="w-full flex items-center justify-between py-2 group">
                  <div className="flex items-center gap-2"><item.icon className="w-3.5 h-3.5 dash-muted" /><p className="font-semibold dash-text text-sm group-hover:text-indigo-500 transition">{item.label}</p></div>
                  <ChevronRight className="w-4 h-4 dash-muted group-hover:text-indigo-500 transition" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Appearance — WORKING theme toggle */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="dash-card p-5 rounded-[1.5rem] shadow-sm border transition-colors" style={{ borderColor: "var(--dash-border)" }}>
            <div className="flex items-center gap-2.5 mb-4"><div className="p-1.5 bg-purple-500/10 rounded-lg"><Palette className="w-4 h-4 text-purple-500" /></div><h3 className="font-bold dash-text text-sm">Appearance</h3></div>
            <div className="grid grid-cols-3 gap-2">
              {(["light", "dark", "system"] as ThemeOption[]).map(t => (
                <button key={t} onClick={() => setTheme(t)} className={`py-3 rounded-xl font-semibold text-sm border-2 transition capitalize flex items-center justify-center gap-2 ${theme === t ? "border-indigo-500 bg-indigo-500/10 text-indigo-500" : "border-transparent bg-black/5 dark:bg-white/5 dash-muted hover:bg-black/10 dark:hover:bg-white/10"}`}>
                  {theme === t && <Check className="w-4 h-4" />}
                  {t}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Help */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="dash-card p-5 rounded-[1.5rem] shadow-sm border transition-colors" style={{ borderColor: "var(--dash-border)" }}>
            <div className="flex items-center gap-2.5 mb-4"><div className="p-1.5 bg-emerald-500/10 rounded-lg"><HelpCircle className="w-4 h-4 text-emerald-500" /></div><h3 className="font-bold dash-text text-sm">Help & Support</h3></div>
            <div className="space-y-0">
              {["FAQs & Help Center", "Report a Problem", "Contact NexBank Support", "Privacy Policy", "Terms of Service"].map((item, i) => (
                <motion.button key={i} whileHover={{ x: 3 }} className="w-full flex items-center justify-between py-2.5 group border-b last:border-0" style={{ borderColor: "var(--dash-border)" }}>
                  <p className="font-semibold dash-text text-sm group-hover:text-indigo-500 transition">{item}</p>
                  <ChevronRight className="w-4 h-4 dash-muted group-hover:text-indigo-500 transition" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <motion.button whileTap={{ scale: 0.98 }} onClick={handleSave} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-indigo-500/20 text-sm">
              {saved ? "✓ Saved!" : "Save Settings"}
            </motion.button>
            <motion.button whileTap={{ scale: 0.98 }} onClick={() => { logout(); window.location.href = "/"; }} className="flex items-center justify-center gap-2 flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold py-3.5 rounded-xl border border-red-500/20 transition text-sm">
              <LogOut className="w-4 h-4" /> Sign Out
            </motion.button>
          </div>
        </div>
      </div>
    </>
  );
}
