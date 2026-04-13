"use client";

import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

export default function OrderCTA() {
  const phone = process.env.NEXT_PUBLIC_PHONE || '0123-456-789';

  return (
    <section className="relative py-24 bg-dark-section overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
            Bạn muốn sở hữu một tác phẩm nghệ thuật độc bản?
          </h2>
          <p className="font-sans text-white/70 text-lg mb-10 leading-relaxed">
            Mỗi bức tranh là sự kết tinh của cảm xúc và sự tỉ mỉ. Hãy liên hệ với chúng tôi để lắng nghe câu chuyện về từng tác phẩm hoặc đặt hàng những bức tranh thiết kế riêng dành cho bạn.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/lien-he"
              className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 shadow-[0_0_20px_rgba(200,149,108,0.4)]"
            >
              Liên Hệ Đặt Tranh Ngay
            </Link>
            
            <a 
              href={`tel:${phone.replace(/-/g, '')}`}
              className="w-full sm:w-auto flex items-center justify-center gap-2 border border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-colors"
            >
              <PhoneCall size={20} />
              <span>Gọi tư vấn: {phone}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
