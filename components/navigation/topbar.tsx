"use client";

import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { Logo } from "@/components/ui/logo";

export function TopBar() {
  const { profile } = useAppState();
  const navItems = [
    { href: "/app/dashboard", label: "Dashboard" },
    { href: "/app/roadmap", label: "Roadmap" },
    { href: "/app/tasks", label: "Tasks" },
    { href: "/app/guidance", label: "Guidance" },
    { href: "/app/analytics", label: "Progress" },
    { href: "/app/profile", label: "Profile" },
  ];

  return (
    <header className="border-b border-white/10 bg-[#09111d]/85 backdrop-blur xl:hidden">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-3">
          <div className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 sm:block">
            {profile.creativeField} · {profile.careerStage}
          </div>
          <Link
            href="/app/guidance"
            className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white"
          >
            <Sparkles className="h-4 w-4 text-ember" />
            AI Guide
          </Link>
          <button
            type="button"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-white"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
        </div>
        <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
