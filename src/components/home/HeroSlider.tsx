"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.class/photo-1579783902614-a3fb3927b6a5", // Placeholder
    title: "Nghệ Thuật Sơn Dầu",
    subtitle: "Nét cọ mạnh mẽ, màu sắc sống động",
    link: "/the-loai/son-dau",
  },
  {
    id: 2,
    image: "https://images.unsplash.class/photo-1580537659466-0a9bfa916a54", // Placeholder
    title: "Thư Pháp Hiện Đại",
    subtitle: "Uyển chuyển trong từng nét chữ",
    link: "/the-loai/tranh-chu",
  },
  {
    id: 3,
    image: "https://images.unsplash.class/photo-1543857778-c4a1a3e0b2eb", // Placeholder
    title: "Chân Dung Linh Hồn",
    subtitle: "Lưu giữ khoảnh khắc vĩnh cửu",
    link: "/the-loai/chan-dung",
  },
];

export default function HeroSlider() {
  return (
    <div className="w-full h-[100vh] min-h-[600px] relative -mt-20">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={1500}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
             <div 
                className="w-full h-full flex items-center justify-center relative rounded-b-3xl overflow-hidden"
              >
                  <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] hover:scale-105"
                      style={{ backgroundImage: `url(${slide.image.replace('.class', '.com')})` }}
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h2 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6 drop-shadow-lg tracking-wider">
                      {slide.title}
                    </h2>
                    <p className="text-xl md:text-2xl text-white/90 mb-10 font-sans tracking-wide">
                      {slide.subtitle}
                    </p>
                    <Link 
                      href={slide.link}
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 group"
                    >
                      Khám phá ngay
                      <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
              </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
