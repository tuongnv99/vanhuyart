"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    id: "son-dau",
    title: "Sơn Dầu",
    description: "Nhịp điệu dạt dào của màu sắc và chất liệu",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    link: "/the-loai/son-dau"
  },
  {
    id: "tranh-chu",
    title: "Tranh Chữ",
    description: "Gửi gắm tâm ý qua từng nét cọ thư pháp",
    image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54",
    link: "/the-loai/tranh-chu"
  },
  {
    id: "chan-dung",
    title: "Chân Dung",
    description: "Khắc họa thần thái và vẻ đẹp nội tâm",
    image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb",
    link: "/the-loai/chan-dung"
  }
];

export default function CategoriesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase text-sm mb-4"
          >
            Bộ Sưu Tập
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-foreground"
          >
            Thể Loại Sáng Tác
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative h-[500px] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="font-serif text-3xl text-white font-bold mb-2 transform transition-transform duration-300 group-hover:-translate-y-4">
                  {cat.title}
                </h3>
                <p className="text-white/80 font-sans mb-0 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-4">
                  {cat.description}
                </p>
              </div>

              {/* Action Link overlay */}
              <Link href={cat.link} className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
                <div className="bg-primary hover:bg-primary-dark text-white rounded-full p-4 transform scale-50 group-hover:scale-100 transition-transform duration-300 delay-100 shadow-xl">
                    <ArrowUpRight size={28} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
