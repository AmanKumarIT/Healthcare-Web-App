import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "HealthCare Support — AI-Powered Medical Assistance for NGOs",
  description:
    "Submit your symptoms and receive instant AI-powered health guidance. A free healthcare support tool built for NGOs and underserved communities.",
  keywords: ["healthcare", "NGO", "medical assistance", "AI health", "symptoms checker"],
  openGraph: {
    title: "HealthCare Support",
    description: "AI-powered symptom analysis for NGO healthcare support.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-teal-50/20 font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <footer className="mt-20 border-t border-gray-100 bg-white/60 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  HealthCare Support
                </span>
              </div>
              <p className="text-xs text-gray-400 text-center">
                ⚠ This tool provides AI-generated guidance only. Always consult a
                qualified healthcare professional for medical decisions.
              </p>
              <p className="text-xs text-gray-400">© 2024 NGO Healthcare Initiative</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
