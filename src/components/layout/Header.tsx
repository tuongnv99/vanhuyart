"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-primary">
          vanhuyart.
        </Link>

        {/* Desktop Nav */}
        <nav className={`hidden md:flex items-center gap-8 font-sans ${isScrolled ? 'text-foreground' : 'text-white'}`}>
          <Link href="/" className="hover:text-primary transition-colors">Trang chủ</Link>
          <div className="group relative">
            <button className="hover:text-primary transition-colors py-2">Thể loại</button>
            {/* Submenu wrapper with top padding to bridge the gap */}
            <div className="absolute left-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="bg-white text-foreground shadow-lg rounded-md overflow-hidden">
                <Link href="/the-loai/son-dau" className="block px-4 py-3 text-sm hover:bg-gray-50 hover:text-primary">Sơn dầu</Link>
                <Link href="/the-loai/tranh-chu" className="block px-4 py-3 text-sm hover:bg-gray-50 hover:text-primary">Tranh chữ</Link>
                <Link href="/the-loai/chan-dung" className="block px-4 py-3 text-sm hover:bg-gray-50 hover:text-primary">Chân dung</Link>
              </div>
            </div>
          </div>
          <Link href="/gioi-thieu" className="hover:text-primary transition-colors">Giới thiệu</Link>
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <Link href="/lien-he" className="hover:text-primary transition-colors">Liên hệ</Link>
        </nav>

        {/* Desktop CTA / empty slot for balance */}
        <div className="hidden md:block w-24"></div>

        {/* Mobile menu button */}
        <button 
          className={`md:hidden ${isScrolled ? 'text-foreground' : 'text-white'}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white text-foreground shadow-lg transition-all duration-300 origin-top ${mobileMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
        <nav className="flex flex-col p-4 border-t gap-4 font-sans">
          <Link onClick={() => setMobileMenuOpen(false)} href="/" className="hover:text-primary py-2 text-center">Trang chủ</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/the-loai/son-dau" className="hover:text-primary py-2 pl-4 border-l-2 border-primary/20 bg-gray-50">Sơn dầu</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/the-loai/tranh-chu" className="hover:text-primary py-2 pl-4 border-l-2 border-primary/20 bg-gray-50">Tranh chữ</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/the-loai/chan-dung" className="hover:text-primary py-2 pl-4 border-l-2 border-primary/20 bg-gray-50">Chân dung</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/gioi-thieu" className="hover:text-primary py-2 text-center">Giới thiệu</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/blog" className="hover:text-primary py-2 text-center">Blog</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/lien-he" className="hover:text-primary py-2 text-center">Liên hệ</Link>
        </nav>
      </div>
    </header>
  );
}
