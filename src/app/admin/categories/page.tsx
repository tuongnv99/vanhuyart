"use client";

import Link from "next/link";
import { Plus, Edit, Trash2, LayoutList } from "lucide-react";

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <LayoutList size={24} className="text-primary" />
          Thể loại tranh
        </h1>
        <Link 
          href="/admin/categories/new"
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium text-sm"
        >
          <Plus size={16} />
          Thêm thể loại
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { id: 1, name: "Sơn Dầu", slug: "son-dau", count: 18, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5", status: "Hoạt động" },
          { id: 2, name: "Tranh Chữ", slug: "tranh-chu", count: 8, image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54", status: "Hoạt động" },
          { id: 3, name: "Chân Dung", slug: "chan-dung", count: 6, image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb", status: "Ẩn" },
        ].map((cat) => (
          <div key={cat.id} className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
               <div className="absolute bottom-4 left-4 text-white">
                 <h3 className="font-serif text-2xl font-bold mb-1">{cat.name}</h3>
                 <p className="text-sm text-white/80">{cat.count} tác phẩm</p>
               </div>
               <div className="absolute top-4 right-4">
                 <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${cat.status === 'Hoạt động' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
                   {cat.status}
                 </span>
               </div>
            </div>
            
            <div className="p-4 flex justify-between items-center bg-gray-50 border-t border-gray-100">
              <span className="text-sm text-gray-500 font-mono">/{cat.slug}</span>
              <div className="flex gap-2">
                <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-colors" title="Sửa">
                  <Edit size={16} />
                </button>
                <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-lg transition-colors" title="Xóa">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
