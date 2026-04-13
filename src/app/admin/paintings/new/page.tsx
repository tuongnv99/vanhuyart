"use client";

import Link from "next/link";
import { ArrowLeft, Save, Upload, X } from "lucide-react";

export default function NewPaintingPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div className="flex items-center justify-between">
        <Link href="/admin/paintings" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft size={18} />
          <span>Quay lại danh sách</span>
        </Link>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-lg transition-colors font-medium text-sm">
            Lưu nháp
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium text-sm">
            <Save size={16} />
            Lưu & Xuất bản
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-8">
        <form className="space-y-8">
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Tên tác phẩm <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              placeholder="Nhập tên tác phẩm..." 
              className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900">Thể loại <span className="text-red-500">*</span></label>
              <select className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option value="">Chọn thể loại</option>
                <option value="son-dau">Sơn Dầu</option>
                <option value="tranh-chu">Tranh Chữ</option>
                <option value="chan-dung">Chân Dung</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900">Năm sáng tác</label>
              <input 
                type="number" 
                defaultValue={new Date().getFullYear()} 
                className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900">Kích thước</label>
               <input 
                 type="text" 
                 placeholder="VD: 60x80cm" 
                 className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
               />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-900">Trạng thái</label>
               <select className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50">
                 <option value="published">Đang bán</option>
                 <option value="sold">Đã bán</option>
                 <option value="collection">Bộ sưu tập (Không bán)</option>
               </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Mô tả tác phẩm</label>
            <textarea 
              rows={5} 
              placeholder="Kể câu chuyện về bức tranh này..." 
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Ảnh tác phẩm <span className="text-red-500">*</span></label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-4">
                <Upload size={24} />
              </div>
              <h4 className="text-gray-900 font-medium mb-1">Kéo thả ảnh vào đây</h4>
              <p className="text-sm text-gray-500">Hoặc click để chọn file từ máy tính</p>
              <p className="text-xs text-gray-400 mt-2">Định dạng hỗ trợ: JPG, PNG, WEBP. Tối đa 5MB</p>
            </div>
          </div>

        </form>
      </div>

    </div>
  );
}
