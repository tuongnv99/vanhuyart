"use client";

import { Phone, Mail, MapPin, Send, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");
  const phone = process.env.NEXT_PUBLIC_PHONE || '0123-456-789';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Mock API call
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  return (
    <>
      <section className="bg-dark-section pb-24 pt-32 text-center -mt-20">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <MessageSquare size={48} className="text-primary mx-auto mb-6 opacity-80" />
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">Liên Hệ</h1>
          <p className="font-sans text-white/70 text-lg md:text-xl">
            Hãy để lại lời nhắn nếu bạn ấn tượng với các tác phẩm, muốn đặt vẽ riêng, hoặc đơn giản là muốn trò chuyện về nghệ thuật.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info */}
            <div className="w-full lg:w-1/3 lg:mt-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xl mb-1">Điện thoại</h4>
                    <p className="text-muted font-sans text-sm mb-2">Hỗ trợ tư vấn và đặt tranh nhanh nhất.</p>
                    <a href={`tel:${phone.replace(/-/g, '')}`} className="font-bold text-foreground hover:text-primary transition-colors">
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xl mb-1">Email</h4>
                    <p className="text-muted font-sans text-sm mb-2">Gửi yêu cầu hợp tác hoặc dự án lớn.</p>
                    <a href="mailto:contact@vanhuyart.com" className="font-bold text-foreground hover:text-primary transition-colors">
                      contact@vanhuyart.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xl mb-1">Địa chỉ (Xưởng vẽ)</h4>
                    <p className="text-muted font-sans text-sm mb-2">Vui lòng ghé thăm sau khi đã hẹn trước.</p>
                    <p className="font-bold text-foreground">
                      Hà Nội, Việt Nam
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="w-full lg:w-2/3">
              <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100">
                <h3 className="font-serif text-3xl font-bold mb-8">Gửi Lời Nhắn</h3>
                
                {formStatus === "success" ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Gửi thành công!</h3>
                    <p className="text-muted mb-8">Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi lại trong thời gian sớm nhất.</p>
                    <button 
                      onClick={() => setFormStatus("idle")}
                      className="bg-primary text-white px-8 py-3 rounded-full font-medium"
                    >
                      Gửi tin khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 form-control">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-foreground">Họ và tên</label>
                        <input required type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" placeholder="Nguyễn Văn A" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium text-foreground">Số điện thoại</label>
                        <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" placeholder="0912..." />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="interest" className="text-sm font-medium text-foreground">Thể loại quan tâm</label>
                      <select id="interest" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white">
                        <option value="none">-- Không chọn cụ thể --</option>
                        <option value="son-dau">Tranh Sơn Dầu</option>
                        <option value="tranh-chu">Tranh Chữ Thư Pháp</option>
                        <option value="chan-dung">Tranh Chân Dung</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-foreground">Nội dung</label>
                      <textarea required id="message" rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none" placeholder="Viết lời nhắn của bạn ở đây..."></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={formStatus === "submitting"}
                      className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {formStatus === "submitting" ? (
                        <>Đang gửi...</>
                      ) : (
                        <>
                          <Send size={18} />
                          Gửi Đi
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
