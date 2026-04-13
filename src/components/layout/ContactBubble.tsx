"use client";

import { useState } from "react";
import { Phone, MessageCircle, X } from "lucide-react";

export default function ContactBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const phone = process.env.NEXT_PUBLIC_PHONE || '0123456789';
  const zaloUrl = process.env.NEXT_PUBLIC_ZALO || 'https://zalo.me/0123456789';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-sans">
      {/* Expanded Menu */}
      <div 
        className={`flex flex-col gap-3 transition-all duration-300 origin-bottom ${
          isOpen ? 'scale-y-100 opacity-100 translate-y-0' : 'scale-y-0 opacity-0 translate-y-8 absolute bottom-0'
        }`}
      >
        <a 
          href={zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-white hover:bg-gray-50 text-foreground px-4 py-3 rounded-full shadow-lg border border-gray-100 transition-transform hover:scale-105"
        >
          <span className="font-medium text-sm">Zalo</span>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shrink-0">
            <MessageCircle size={16} />
          </div>
        </a>
        
        <a 
          href={`tel:${phone}`}
          className="flex items-center gap-3 bg-white hover:bg-gray-50 text-foreground px-4 py-3 rounded-full shadow-lg border border-gray-100 transition-transform hover:scale-105"
        >
          <span className="font-medium text-sm">{phone}</span>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white shrink-0">
            <Phone size={16} />
          </div>
        </a>
      </div>

      {/* Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(200,149,108,0.4)] hover:scale-110 transition-transform z-10 animate-bounce"
        aria-label="Contact"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
