import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StatusManager — Real-Time Service State Lifecycle Management",
    template: "%s | StatusManager",
  },
  description:
    "Automate, monitor, and control your service state with real-time Server-Sent Events (SSE). Manage automated status transitions (Pending → Accepted → Blocked) with pause/resume controls and a unified dashboard.",
  keywords: [
    "status management",
    "service state lifecycle",
    "real-time monitoring",
    "server-sent events",
    "SSE",
    "automated state transitions",
    "dashboard",
    "service health",
    "state machine",
    "workflow automation",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
