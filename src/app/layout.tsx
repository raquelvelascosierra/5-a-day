import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#f1f5f1",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "5-a-Day | Fruit & Veg Tracker",
  description:
    "Track your daily fruit, vegetable, and legume portions against the UK-recommended 5-a-day target.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "5-a-Day",
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="antialiased">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
