import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduCanHub | The Editorial Standard for Modern Learners",
  description: "Curating evidence-based educational insights, synthesis briefs, microeconomics mapping, and cognitive focus systems for rigorous scholastic pursuits.",
  keywords: [
    "Cognitive Scaffolding",
    "Digital Deep Work",
    "Study Architecture",
    "Microeconomics of Attention",
    "Behavioral Science",
    "LLM Academia",
    "Socratic Scaffolds",
    "Academic Editorial Publication"
  ],
  authors: [{ name: "Dr. Elena Rostova" }, { name: "Jameson Vance" }, { name: "Sarah Jenkins, Ph.D." }],
  openGraph: {
    title: "EduCanHub | The Editorial Standard for Modern Learners",
    description: "Curating evidence-based educational insights, synthesis briefs, microeconomics mapping, and cognitive focus systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "EduCanHub | The Editorial Standard for Modern Learners",
    description: "Evidence-based learning techniques, macroeconomics trends, and cognitive systems.",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#faf9f6] text-[#182419] min-h-screen antialiased selection:bg-[#5c614d] selection:text-[#faf9f6]">
        {children}
      </body>
    </html>
  );
}
