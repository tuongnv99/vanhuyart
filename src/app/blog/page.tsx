import Link from "next/link";
import { ArrowRight, Calendar, User, BookOpen } from "lucide-react";

// Using the same mock data as in BlogSection for consistency
const allPosts = [
  {
    id: "bai-viet-1",
    title: "Phóng sự: Nét đẹp thâm trầm của Sơn Dầu đương đại",
    excerpt: "Sơn dầu không chỉ là chất liệu, nó còn là tiếng nói của cảm xúc. Khám phá cách các họa sĩ trẻ đang làm mới...",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    date: "12 Thg 04, 2026",
    author: "Van Huy",
    category: "Sơn Dầu"
  },
  {
    id: "bai-viet-2",
    title: "Tranh Chữ - Khi tĩnh tại hòa quyện cùng nghệ thuật",
    excerpt: "Nghệ thuật thư pháp không chỉ đòi hỏi sự khéo léo của đôi tay mà còn cần một tâm trí hoàn toàn thanh tịnh...",
    image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54",
    date: "05 Thg 04, 2026",
    author: "Van Huy",
    category: "Tranh Chữ"
  },
  {
    id: "bai-viet-3",
    title: "Cách bảo quản tranh nghệ thuật bền bỉ theo thời gian",
    excerpt: "Những típ nhỏ nhưng vô cùng quan trọng giúp những đứa con tinh thần của bạn luôn giữ được vẻ đẹp vĩnh cửu...",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b",
    date: "28 Thg 03, 2026",
    author: "Van Huy",
    category: "Kiến thức"
  },
  {
    id: "bai-viet-4",
    title: "Chân dung: Mảnh ghép tâm hồn qua đôi mắt",
    excerpt: "Làm thế nào để bắt được cái thần của con người trong một bức chân dung tĩnh? Đó là câu hỏi lớn nhất...",
    image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb",
    date: "20 Thg 03, 2026",
    author: "Van Huy",
    category: "Chân Dung"
  },
  {
    id: "bai-viet-5",
    title: "Phòng tranh sẽ sống thế nào trong thời đại số?",
    excerpt: "Trong khi nghệ thuật số lên ngôi, tranh vật lý vẫn giữ cho mình một vị thế độc tôn nhờ trải nghiệm xúc giác chân thật...",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f",
    date: "10 Thg 03, 2026",
    author: "Van Huy",
    category: "Review"
  },
  {
    id: "bai-viet-6",
    title: "Màu ấm và Nhịp tim",
    excerpt: "Khoa học chứng minh màu ấm trong hội họa tác động trực tiếp tới nhịp tim và cảm xúc của người quan sát...",
    image: "https://images.unsplash.com/photo-1563820258-0ceaefe93165",
    date: "02 Thg 03, 2026",
    author: "Van Huy",
    category: "Kiến thức"
  }
];

export const metadata = {
  title: "Blog | vanhuyart",
  description: "Chia sẻ kiến thức, kỹ thuật và cảm nhận về nghệ thuật hội họa.",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-dark-section pb-24 pt-32 text-center -mt-20">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <BookOpen size={48} className="text-primary mx-auto mb-6 opacity-80" />
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">Blog Nghệ Thuật</h1>
          <p className="font-sans text-white/70 text-lg md:text-xl">
            Nơi ghi chép lại những chiêm nghiệm, kỹ thuật và nhịp sống xung quanh thế giới hội họa.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
            {allPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                    {post.category}
                  </div>
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-muted text-sm mb-4 font-sans border-b border-gray-100 pb-4">
                    <span className="flex items-center gap-1.5"><Calendar size={14} />{post.date}</span>
                    <span className="flex items-center gap-1.5"><User size={14} />{post.author}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4 leading-snug group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h3>
                  <p className="font-sans text-muted mb-8 line-clamp-3 flex-1">{post.excerpt}</p>
                  <Link 
                    href={`/blog/${post.id}`} 
                    className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark uppercase tracking-wider mt-auto w-max"
                  >
                    Đọc toàn bộ <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-10 py-3 rounded-full font-medium transition-colors">
              Tải thêm bài viết
            </button>
          </div>

        </div>
      </section>
    </>
  );
}
