import type { ReactNode } from "react";
import { DocsShell } from "@/components/DocsShell";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <DocsShell>{children}</DocsShell>
      </main>
      <Footer />
    </div>
  );
}
