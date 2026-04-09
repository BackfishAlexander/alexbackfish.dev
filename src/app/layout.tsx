import type { Metadata } from "next";
import { Fira_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import AdminProvider from "@/components/AdminProvider";
import "./globals.css";

const firaMono = Fira_Mono({
  variable: "--font-fira-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "alexander backfish",
  description: "Software engineer based in Raleigh, NC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={firaMono.variable}>
      <body>
        <AdminProvider>
          <div className="mx-auto max-w-[800px] px-1.5 pt-2.5">
            <Nav />
            <main>{children}</main>
            <footer className="mt-12 pb-6 text-center text-[12px] text-[#666]">
              <p>&copy; {new Date().getFullYear()} Alexander Backfish</p>
            </footer>
          </div>
        </AdminProvider>
      </body>
    </html>
  );
}
