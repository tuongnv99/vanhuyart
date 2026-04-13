"use client";

import { Search, Filter, Mail, CheckCircle, Clock } from "lucide-react";

export default function ContactsPage() {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo Tên, SĐT, Email..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors font-medium text-sm">
          <Filter size={16} />
          Trạng thái: Tất cả
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
                <th className="py-4 px-6 min-w-[200px]">Khách hàng</th>
                <th className="py-4 px-6 min-w-[150px]">Liên hệ</th>
                <th className="py-4 px-6">Quan tâm</th>
                <th className="py-4 px-6 min-w-[250px]">Nội dung</th>
                <th className="py-4 px-6">Ngày gửi</th>
                <th className="py-4 px-6 text-right">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { id: 1, name: "Lê Minh Trí", phone: "0901234567", email: "tri.le@example.com", cat: "Sơn Dầu", msg: "Tôi muốn đặt một bức sơn dầu phong cảnh khổ lớn 120x180.", date: "12/04/2026", status: "Chưa đọc" },
                { id: 2, name: "Hoàng Thanh", phone: "0987654321", email: "thanh.h@example.com", cat: "Chân Dung", msg: "Xin chào, tôi cần tư vấn vẽ chân dung gia đình 4 người.", date: "11/04/2026", status: "Đã liên hệ" },
                { id: 3, name: "Phạm Văn Đức", phone: "0934111222", email: "duc.p@example.com", cat: "Tranh Chữ", msg: "Mình muốn mua bức tranh chữ Tâm có sẵn đợt trước.", date: "09/04/2026", status: "Hoàn tất" },
              ].map((row) => (
                <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-bold text-gray-900">{row.name}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-gray-900 font-medium">{row.phone}</div>
                    <div className="text-gray-500 text-xs">{row.email}</div>
                  </td>
                  <td className="py-4 px-6 text-gray-600 font-medium">
                    {row.cat}
                  </td>
                  <td className="py-4 px-6 text-gray-600">
                    <div className="truncate max-w-[200px]" title={row.msg}>{row.msg}</div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{row.date}</td>
                  <td className="py-4 px-6 text-right">
                    {row.status === 'Chưa đọc' && (
                      <button className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 border border-amber-200 rounded-full text-xs font-bold hover:bg-amber-100 transition-colors">
                         <Clock size={12} /> Chưa đọc
                      </button>
                    )}
                    {row.status === 'Đã liên hệ' && (
                      <button className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded-full text-xs font-bold hover:bg-blue-100 transition-colors">
                         <Mail size={12} /> Đã liên hệ
                      </button>
                    )}
                    {row.status === 'Hoàn tất' && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 border border-green-200 rounded-full text-xs font-bold">
                         <CheckCircle size={12} /> Hoàn tất
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
