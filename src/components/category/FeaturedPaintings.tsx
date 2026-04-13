"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";

interface Painting {
  id: string;
  title: string;
  size: string;
  year: number;
  image: string;
}

export default function FeaturedPaintings({ paintings }: { paintings: Painting[] }) {
  const [displayCount, setDisplayCount] = useState(6);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const visiblePaintings = paintings.slice(0, displayCount);
  const hasMore = displayCount < paintings.length;

  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 6, paintings.length));
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16">
          <h4 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Gallery</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Tranh Nổi Bật</h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visiblePaintings.map((painting, index) => (
              <motion.div
                key={painting.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: (index % 6) * 0.1 }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedImage(painting.image)}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md">
                   <img 
                    src={painting.image} 
                    alt={painting.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                       <Maximize2 size={24} />
                     </div>
                   </div>
                </div>
                <div className="mt-4 text-center">
                  <h4 className="font-serif text-xl font-bold text-foreground">{painting.title}</h4>
                  <p className="font-sans text-muted text-sm mt-1">{painting.size} • {painting.year}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More Button */}
        {hasMore && (
           <div className="mt-16 text-center">
              <button 
                onClick={loadMore}
                className="inline-block border text-foreground border-gray-300 hover:border-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-medium transition-all"
              >
                Xem Thêm
              </button>
           </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Lightbox image"
              className="max-w-full max-h-full object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
