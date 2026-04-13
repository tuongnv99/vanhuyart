"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";

const recentPosts = [
  {
    id: "bai-viet-1",
    title: "Phóng sự: Nét đẹp thâm trầm của Sơn Dầu đương đại",
    excerpt: "Sơn dầu không chỉ là chất liệu, nó còn là tiếng nói của cảm xúc. Khám phá cách các họa sĩ trẻ đang làm mới...",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    date: "12 Thg 04, 2026",
    author: "Van Huy"
  },
  {
    id: "bai-viet-2",
    title: "Tranh Chữ - Khi tĩnh tại hòa quyện cùng nghệ thuật",
    excerpt: "Nghệ thuật thư pháp không chỉ đòi hỏi sự khéo léo của đôi tay mà còn cần một tâm trí hoàn toàn thanh tịnh...",
    image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54",
    date: "05 Thg 04, 2026",
    author: "Van Huy"
  },
  {
    id: "bai-viet-3",
    title: "Cách bảo quản tranh nghệ thuật bền bỉ theo thời gian",
    excerpt: "Những típ nhỏ nhưng vô cùng quan trọng giúp những đứa con tinh thần của bạn luôn giữ được vẻ đẹp vĩnh cửu...",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b",
    date: "28 Thg 03, 2026",
    author: "Van Huy"
  }
];

export default function BlogSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div>
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-widest uppercase text-sm mb-4"
            >
              Góc Chia Sẻ
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl font-bold text-foreground"
            >
              Blog Nghệ Thuật
            </motion.h2>
          </div>
          <Link 
            href="/blog" 
            className="flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors group"
          >
            Xem tất cả bài viết
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-muted text-sm mb-4 font-sans">
                  <span className="flex items-center gap-1.5"><Calendar size={14} />{post.date}</span>
                  <span className="flex items-center gap-1.5"><User size={14} />{post.author}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                  <Link href={`/blog/${post.id}`}>{post.title}</Link>
                </h3>
                <p className="font-sans text-muted mb-6 line-clamp-3 flex-1">{post.excerpt}</p>
                <Link 
                  href={`/blog/${post.id}`} 
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark uppercase tracking-wider"
                >
                  Đọc tiếp <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
