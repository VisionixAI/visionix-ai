import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { markdownContent } from "@/lib/markDown";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Setup, commands, zone states, and troubleshooting for the Visionix CLI.",
};

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-[#f2f2f0]">
      <Navbar />
      <main id="main" className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <MarkdownRenderer content={markdownContent} />
      </main>
      <Footer />
    </div>
  );
}
