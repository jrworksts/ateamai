import type { Metadata } from "next";
import "./globals.css";
import { AppStateProvider } from "@/components/providers/app-state-provider";

export const metadata: Metadata = {
  title: "ATeam AI",
  description: "Your AI manager for building a creative career.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-[#07101b] text-white antialiased">
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
