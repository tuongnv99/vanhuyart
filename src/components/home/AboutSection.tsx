"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { useState } from "react";

export default function AboutSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Column: Images & Video */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f" alt="Họa sĩ vanhuyart" className="w-full h-full object-cover" />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square">
                   {/* mock image */}
                   <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1" alt="Quá trình vẽ" className="w-full h-full object-cover" />
                </div>
              </div>
              
              <div className="space-y-4">
                {/* Video Block Placeholder */}
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square group cursor-pointer bg-dark-section flex items-center justify-center">
                   {isVideoPlaying ? (
                       <div className="w-full h-full bg-black flex items-center justify-center text-white text-sm">
                           Video Short (Mock)
                       </div>
                   ) : (
                       <>
                           <img src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7" alt="Video thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                           <div 
                               className="absolute inset-0 flex items-center justify-center"
                               onClick={() => setIsVideoPlaying(true)}
                           >
                               <div className="w-16 h-16 bg-primary/90 text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(200,149,108,0.5)]">
                                   <Play fill="currentColor" size={24} className="ml-1" />
                               </div>
                           </div>
                       </>
                   )}
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5]">
                  <img src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b" alt="Chi tiết nét cọ" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            {/* Decoration Element */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-accent/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Right Column: Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h4 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Về Nghệ Sĩ</h4>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Đánh thức cảm xúc <br />qua từng nét cọ
            </h2>
            <div className="space-y-6 text-muted font-sans text-lg mb-10 leading-relaxed">
              <p>
                Chào bạn, tôi là Van Huy. Với tôi, hội họa không chỉ là việc tái tạo lại hình ảnh, mà là cách để ghi lại tóm gọn linh hồn của cảnh vật, con người và những cảm xúc khó diễn tả bằng lời.
              </p>
              <p>
                Trải qua nhiều năm gắn bó với màu cọ, tôi luôn tìm kiếm sự cân bằng giữa kỹ thuật truyền thống và góc nhìn hiện đại, tạo ra những tác phẩm có chiều sâu, mang đậm dấu ấn cá nhân.
              </p>
            </div>
            <Link 
              href="/gioi-thieu"
              className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-medium transition-colors"
            >
              Tìm hiểu thêm về tôi
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
