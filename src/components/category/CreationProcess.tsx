"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

interface Step {
  step: number;
  title: string;
  description: string;
  image: string;
}

export default function CreationProcess({ steps }: { steps: Step[] }) {
  const scrollToNext = (index: number) => {
    const nextEl = document.getElementById(`step-${index + 1}`);
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-background">
      {/* Header section */}
      <div className="py-24 text-center">
        <h4 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Hành trình nghệ thuật</h4>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Quá Trình Sáng Tác</h2>
      </div>

      {steps.map((item, index) => {
        const isEven = index % 2 === 0;

        return (
          <section
            key={item.step}
            id={`step-${index}`}
            className="relative min-h-[90vh] flex items-center py-16 overflow-hidden"
          >
            <div className="container mx-auto px-4 md:px-8">
              <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                
                {/* Image Column */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, margin: "-20%" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                    />
                    {/* Step Number Overlay Overlay */}
                    <div className="absolute top-6 left-6 font-serif text-8xl font-bold text-white/30 backdrop-blur-sm px-4 py-2 rounded-2xl select-none">
                      0{item.step}
                    </div>
                  </div>
                </motion.div>

                {/* Text Column */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-20%" }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full lg:w-1/2 space-y-6"
                >
                  <div className="text-primary font-serif italic text-2xl">Bước {item.step}</div>
                  <h3 className="font-serif text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                    {item.title}
                  </h3>
                  <div className="w-16 h-1 bg-primary"></div>
                  <p className="font-sans text-lg text-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
                
              </div>
            </div>

            {/* Down Arrow for next step */}
            {index < steps.length - 1 && (
              <motion.button
                onClick={() => scrollToNext(index)}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ margin: "-10%" }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 w-14 h-14 bg-white/80 backdrop-blur-md rounded-full shadow-lg shadow-black/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:scale-110 transition-all duration-300"
                aria-label="Cuộn xuống"
              >
                <ArrowDown size={28} />
              </motion.button>
            )}
          </section>
        );
      })}
    </div>
  );
}
