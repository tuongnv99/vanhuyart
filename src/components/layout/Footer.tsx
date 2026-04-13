import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-section text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="font-serif text-3xl font-bold tracking-wider text-primary mb-4 block">
              vanhuyart.
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6 font-sans">
              Nơi cảm xúc được thăng hoa qua từng nét cọ. Khám phá những tác phẩm nghệ thuật độc đáo mang đậm dấu ấn cá nhân.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">Liên kết</h4>
            <ul className="space-y-3 font-sans text-muted">
              <li><Link href="/" className="hover:text-primary transition-colors">Trang chủ</Link></li>
              <li><Link href="/gioi-thieu" className="hover:text-primary transition-colors">Về nghệ sĩ</Link></li>
              <li><Link href="/lien-he" className="hover:text-primary transition-colors">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">Thể loại</h4>
            <ul className="space-y-3 font-sans text-muted">
              <li><Link href="/the-loai/son-dau" className="hover:text-primary transition-colors">Sơn dầu</Link></li>
              <li><Link href="/the-loai/tranh-chu" className="hover:text-primary transition-colors">Tranh chữ</Link></li>
              <li><Link href="/the-loai/chan-dung" className="hover:text-primary transition-colors">Chân dung</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">Thông tin</h4>
            <ul className="space-y-4 font-sans text-muted">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                <span className="text-sm">Hà Nội, Việt Nam</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary shrink-0" />
                <span className="text-sm">{process.env.NEXT_PUBLIC_PHONE || 'Đang cập nhật'}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary shrink-0" />
                <span className="text-sm">contact@vanhuyart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-sm text-muted font-sans gap-2">
          <p>&copy; {new Date().getFullYear()} vanhuyart. All rights reserved.</p>
          <p>Designed with passion.</p>
        </div>
      </div>
    </footer>
  );
}
