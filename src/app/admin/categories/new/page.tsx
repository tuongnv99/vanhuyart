"use client";

import Link from "next/link";
import { ArrowLeft, Save, Upload, Plus } from "lucide-react";

export default function NewCategoryPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div className="flex items-center justify-between">
        <Link href="/admin/categories" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft size={18} />
          <span>Quay lại danh sách</span>
        </Link>
        <button className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium text-sm">
          <Save size={16} />
          Lưu thể loại
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-8">
        <form className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900">Tên thể loại <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                placeholder="Ví dụ: Sơn Dầu" 
                className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900">URL Slug <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                placeholder="vi-du-son-dau" 
                className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Mô tả ngắn</label>
            <input 
              type="text" 
              placeholder="Hiển thị ở trang chủ (vd: Nhịp điệu dạt dào của màu sắc...)" 
              className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Mô tả chi tiết (Bài viết giới thiệu Header)</label>
            <textarea 
              rows={4} 
              placeholder="Giới thiệu sâu về kỹ thuật và lịch sử của thể loại tranh..." 
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Ảnh bìa (Hero Image) <span className="text-red-500">*</span></label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-4">
                <Upload size={24} />
              </div>
              <h4 className="text-gray-900 font-medium mb-1">Kéo thả ảnh bìa ngang vào đây</h4>
            </div>
          </div>

          {/* Quy Trình Sáng Tác Builder */}
          <div className="border-t border-gray-200 pt-8 mt-8">
             <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Quá Trình Sáng Tác</h3>
                <button type="button" className="flex items-center gap-1 text-primary hover:text-primary-dark font-medium text-sm">
                  <Plus size={16} /> Thêm bước
                </button>
             </div>
             <p className="text-sm text-gray-500 mb-6">Xây dựng các bước hiển thị dạng Fullscreen Scroll cho chuyên mục này.</p>
             
             {/* Step Item Mock */}
             <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 relative">
                 <div className="absolute top-4 right-4 text-gray-400 hover:text-red-500 cursor-pointer">Xóa bước</div>
                 <div className="flex gap-4 items-center mb-4">
                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                    <input type="text" placeholder="Tiêu đề bước (vd: Lên ý tưởng & Phác thảo)" className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 font-bold" />
                 </div>
                 <div className="flex flex-col md:flex-row gap-4 ml-14">
                    <textarea placeholder="Mô tả kỹ thuật..." rows={3} className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"></textarea>
                    <div className="w-full md:w-48 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-white cursor-pointer hover:bg-gray-50">
                        <span className="text-xs text-gray-500 flex flex-col items-center gap-1"><Upload size={16}/> Chọn ảnh</span>
                    </div>
                 </div>
             </div>
          </div>

        </form>
      </div>
    </div>
  );
}
