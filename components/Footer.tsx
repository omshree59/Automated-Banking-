import Link from "next/link";
import { BriefcaseBusiness, Globe, Mail, MessageSquare, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-card pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <BriefcaseBusiness className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold text-xl text-white">Nex<span className="text-secondary-foreground font-light">Bank</span></span>
            </Link>
            <p className="text-zinc-400 text-sm max-w-sm">
              The future of automated banking. Secure, fast, and designed for modern life. Experience unparalleled control over your finances.
            </p>
            <div className="flex items-center gap-2 mt-4 text-xs font-medium text-accent">
              <ShieldCheck className="w-4 h-4" />
              Bank-grade 256-bit encryption
            </div>
            <div className="flex gap-4 mt-8">
              <Link href="#" className="p-2 rounded-full border border-border/50 text-zinc-400 hover:text-white hover:border-border transition"><Globe className="w-4 h-4" /></Link>
              <Link href="#" className="p-2 rounded-full border border-border/50 text-zinc-400 hover:text-white hover:border-border transition"><Mail className="w-4 h-4" /></Link>
              <Link href="#" className="p-2 rounded-full border border-border/50 text-zinc-400 hover:text-white hover:border-border transition"><MessageSquare className="w-4 h-4" /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-6">Products</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">Checking</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">Savings Yield</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">Credit Cards</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">Auto Loans</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">About Us</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">Careers</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">© 2026 NexBank Financial Inc. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-zinc-500">
            <Link href="#" className="hover:text-zinc-300">FDIC Insured</Link>
            <Link href="#" className="hover:text-zinc-300">Equal Housing Lender</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
