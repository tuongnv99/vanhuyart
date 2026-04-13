import Image from "next/image";
import Link from "next/link";
import { Award, Palette, Brush } from "lucide-react";

export const metadata = {
  title: "Giới thiệu | vanhuyart",
  description: "Tìm hiểu thêm về hành trình nghệ thuật và triết lý sáng tác của nghệ sĩ.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center -mt-20 overflow-hidden bg-dark-section">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1513364776144-60967b0f800f)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />
        <div className="relative z-10 text-center px-4 mt-20">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white tracking-widest mb-4">Về Nghệ Sĩ</h1>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            
            <div className="prose prose-lg prose-headings:font-serif prose-p:font-sans mx-auto text-foreground">
              <p className="text-xl md:text-2xl leading-relaxed text-muted mb-12 text-center font-serif italic">
                "Tôi vẽ không phải để tạo ra sự giống nhau, mà để ghi lại linh hồn và hơi thở của từng khoảnh khắc."
              </p>

              <h3 className="text-3xl font-bold mt-16 mb-6">Hành trình đam mê</h3>
              <p className="mb-6">
                Bắt đầu cầm cọ từ những năm tháng còn ngồi trên ghế nhà trường, hội họa với tôi như một người bạn tri kỷ. Không qua bất kỳ trường lớp hàn lâm nào, tôi học vẽ từ việc quan sát cuộc sống, mài giũa kỹ năng qua hàng nghìn giờ thực hành miệt mài trong xưởng vẽ nhỏ của mình.
              </p>
              <p className="mb-12">
                Trải qua nhiều thử nghiệm với màu nước, acrylic, cuối cùng tôi tìm thấy sự hòa hợp tuyệt đối với chất liệu sơn dầu. Sự dẻo dai, độ bóng và chiều sâu màu sắc của sơn dầu giúp tôi thể hiện trọn vẹn những cảm xúc phức tạp nhất.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 not-prose">
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brush size={32} />
                  </div>
                  <h4 className="font-serif font-bold text-xl mb-2">Chất liệu</h4>
                  <p className="text-muted text-sm font-sans">Sơn dầu chất lượng cao, toan linen tự nhiên.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Palette size={32} />
                  </div>
                  <h4 className="font-serif font-bold text-xl mb-2">Phong cách</h4>
                  <p className="text-muted text-sm font-sans">Bán cổ điển kết hợp xu hướng ấn tượng hiện đại.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award size={32} />
                  </div>
                  <h4 className="font-serif font-bold text-xl mb-2">Tác phẩm</h4>
                  <p className="text-muted text-sm font-sans">Hơn 500+ bức tranh hoàn thiện chuyên nghiệp.</p>
                </div>
              </div>

              <h3 className="text-3xl font-bold mb-6">Triết lý nghệ thuật</h3>
              <p>
                Tôi tin rằng một bức tranh đẹp không chỉ nằm ở kỹ thuật hoàn hảo, mà phải có khả năng chạm đến trái tim người xem. Khi vẽ một người, tôi lắng nghe câu chuyện của họ. Khi vẽ một cảnh vật, tôi hòa mình vào không gian đó. Nghệ thuật là tấm gương phản chiếu tâm hồn.
              </p>
            </div>

            <div className="mt-20 text-center flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/the-loai/son-dau"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-colors"
              >
                Khám phá Tác Phẩm
              </Link>
              <Link 
                href="/lien-he"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-medium transition-colors"
              >
                Liên hệ hợp tác
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
