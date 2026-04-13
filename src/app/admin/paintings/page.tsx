"use client";

import Link from "next/link";
import { Plus, Search, Edit, Trash2, Filter } from "lucide-react";

export default function PaintingsPage() {
  return (
    <div className="space-y-6">
      
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm tác phẩm..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors font-medium text-sm">
            <Filter size={16} />
            Lọc
          </button>
          <Link 
            href="/admin/paintings/new"
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium text-sm whitespace-nowrap"
          >
            <Plus size={16} />
            Thêm tác phẩm
          </Link>
        </div>
      </div>

      {/* Paintings Table */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
                <th className="py-4 px-6">Tác phẩm</th>
                <th className="py-4 px-6">Thể loại</th>
                <th className="py-4 px-6">Năm</th>
                <th className="py-4 px-6">Kích thước</th>
                <th className="py-4 px-6">Trạng thái</th>
                <th className="py-4 px-6 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { id: 1, name: "Bản Sonate Mùa Thu", cat: "Sơn Dầu", year: "2024", size: "60x80cm", image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb", status: "Hiển thị" },
                { id: 2, name: "Nhẫn & Tâm", cat: "Tranh Chữ", year: "2024", size: "40x60cm", image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54", status: "Hiển thị" },
                { id: 3, name: "Mảnh Quá Khứ", cat: "Chân Dung", year: "2023", size: "50x70cm", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f", status: "Nháp" },
              ].map((row) => (
                <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={row.image} alt={row.name} className="w-12 h-12 rounded-md object-cover border border-gray-200" />
                      <span className="font-medium text-gray-900">{row.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">
                    <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs">{row.cat}</span>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{row.year}</td>
                  <td className="py-4 px-6 text-gray-600">{row.size}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      row.status === 'Hiển thị' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Sửa">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Xóa">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/50 text-sm text-gray-500">
          <span>Hiển thị 1 - 3 của 32 tác phẩm</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-100 disabled:opacity-50" disabled>Trước</button>
            <button className="px-3 py-1 border border-gray-200 bg-white rounded font-medium text-primary">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-100">2</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-100">Sau</button>
          </div>
        </div>
      </div>
    </div>
  );
}
