"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bot, LayoutDashboard, Map, Settings, Sparkles, SquareCheckBig } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";

const navItems = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/roadmap", label: "Roadmap", icon: Map },
  { href: "/app/tasks", label: "Action Center", icon: SquareCheckBig },
  { href: "/app/guidance", label: "AI Guidance", icon: Bot },
  { href: "/app/analytics", label: "Progress", icon: BarChart3 },
  { href: "/app/profile", label: "Profile", icon: Settings },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-80 shrink-0 border-r border-white/10 bg-[#09111d]/85 px-6 py-8 backdrop-blur xl:block">
      <div className="flex h-full flex-col">
        <Logo />
        <div className="mt-10 rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
          <div className="flex items-center gap-3 text-white">
            <Sparkles className="h-5 w-5 text-ember" />
            <p className="font-medium">AI Manager Mode</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Production and commercialization are synced so your next move is always clear.
          </p>
        </div>

        <nav className="mt-8 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                  active
                    ? "bg-gradient-to-r from-ember/20 to-gold/20 text-white"
                    : "text-white/65 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-[28px] border border-emerald-300/15 bg-emerald-300/10 p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-emerald-100/70">Current focus</p>
          <p className="mt-3 font-display text-xl text-white">Turn your next release into a revenue moment.</p>
        </div>
      </div>
    </aside>
  );
}
