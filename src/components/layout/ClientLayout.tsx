"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactBubble from "@/components/layout/ContactBubble";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <SmoothScroll>
      <Header />
      <main className="flex-1 flex flex-col pt-20">
        {children}
      </main>
      <Footer />
      <ContactBubble />
    </SmoothScroll>
  );
}
