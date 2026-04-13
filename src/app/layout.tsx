import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["vietnamese", "latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["vietnamese", "latin"],
});

export const metadata: Metadata = {
  title: "vanhuyart - Tinh hoa nghệ thuật hội hoạ",
  description: "Trang web giới thiệu tranh cá nhân vanhuyart. Khám phá các tác phẩm sơn dầu, tranh chữ, thiết kế chân dung đầy nghệ thuật.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] antialiased cursor-default" suppressHydrationWarning>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
