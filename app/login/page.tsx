"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { motion } from "framer-motion";
import { Eye, EyeOff, BriefcaseBusiness, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("demo@nexbank.in");
  const [password, setPassword] = useState("demo1234");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // simulate network
    const ok = login(email, password);
    setLoading(false);
    if (ok) router.push("/dashboard");
    else setError("Invalid credentials. Try any email & password.");
  };

  return (
    <div className="min-h-screen bg-[#f3f5fa] flex items-center justify-center p-4">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-200/40 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-200/40 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-white rounded-[2rem] shadow-xl p-8 md:p-12 w-full max-w-md border border-gray-100"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 bg-indigo-50 rounded-xl">
            <BriefcaseBusiness className="w-7 h-7 text-indigo-600" />
          </div>
          <span className="text-2xl font-bold text-gray-900">Nex<span className="font-light text-gray-500">Bank</span></span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h1>
        <p className="text-gray-500 mb-8 font-medium">Sign in to your NexBank account</p>

        {/* Demo hint */}
        <div className="flex items-start gap-3 bg-indigo-50 rounded-xl p-4 mb-6 border border-indigo-100">
          <ShieldCheck className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-indigo-700 font-medium">
            This is a demo login. Any email &amp; password will work. Pre-filled for convenience.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition font-medium"
              placeholder="you@nexbank.in"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition font-medium pr-12"
                placeholder="••••••••"
                required
              />
              <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition">
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-600 text-sm font-medium bg-red-50 px-4 py-3 rounded-xl border border-red-200">
              {error}
            </motion.p>
          )}

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-indigo-500/20 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in…
              </>
            ) : "Sign In to NexBank"}
          </motion.button>

          <p className="text-center text-sm text-gray-500 font-medium">
            Don&apos;t have an account?{" "}
            <button type="button" onClick={() => { login(email || "demo@nexbank.in", "demo"); router.push("/dashboard"); }} className="text-indigo-600 font-semibold hover:underline">
              Create one (Demo)
            </button>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
