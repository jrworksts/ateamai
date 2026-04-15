import { ReactNode } from "react";
import { AppNav } from "@/components/navigation/app-nav";
import { TopBar } from "@/components/navigation/topbar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen xl:flex">
      <TopBar />
      <AppNav />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
