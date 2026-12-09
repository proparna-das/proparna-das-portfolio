import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Proparna Das — makes things for the web",
  description: "Personal portfolio of Proparna Das, full-stack engineer and CTO.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
