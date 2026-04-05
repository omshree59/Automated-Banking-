"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/#features" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <BriefcaseBusiness className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white flex items-center">
              Nex<span className="text-secondary-foreground font-light">Bank</span>
            </span>
          </Link>
          <div className="hidden md:flex space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium transition-colors hover:text-white ${
                  pathname === link.href ? "text-white" : "text-zinc-400"
                }`}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-primary"
                  />
                )}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="hidden sm:block text-sm font-medium text-zinc-300 hover:text-white transition">
              Log in
            </Link>
            <Link
              href="/dashboard"
              className="bg-primary hover:bg-primary/90 text-white text-sm font-medium py-2 px-5 rounded-full transition glow shadow-primary/20 shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
