import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "Some project",
  description: "A simple Next.js frontend and backend demonstration",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Header />

          <div className="app-body">
            <Sidebar />
            <main className="main-content">{children}</main>
          </div>

          <Footer />
        </div>
      </body>
    </html>
  );
}
