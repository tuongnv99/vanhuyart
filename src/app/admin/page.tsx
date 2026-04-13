import { ImageIcon, Tags, MessageSquare, Eye } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { name: "Tổng số tranh", value: "32", icon: ImageIcon, color: "text-blue-600", bg: "bg-blue-100" },
    { name: "Thể loại", value: "3", icon: Tags, color: "text-purple-600", bg: "bg-purple-100" },
    { name: "Liên hệ chờ duyệt", value: "5", icon: MessageSquare, color: "text-amber-600", bg: "bg-amber-100" },
    { name: "Lượt xem trang", value: "1,204", icon: Eye, color: "text-emerald-600", bg: "bg-emerald-100" },
  ];

  return (
    <div className="space-y-6">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 text-sm font-medium">{stat.name}</h3>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Paintings Table Mock */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 overflow-x-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Tranh vừa thêm gần đây</h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="font-medium py-3 px-4">Tên tác phẩm</th>
                <th className="font-medium py-3 px-4">Thể loại</th>
                <th className="font-medium py-3 px-4">Năm</th>
                <th className="font-medium py-3 px-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { name: "Bản Sonate Mùa Thu", cat: "Sơn Dầu", year: "2024" },
                { name: "Nhẫn & Tâm", cat: "Tranh Chữ", year: "2024" },
                { name: "Mảnh Quá Khứ", cat: "Chân Dung", year: "2023" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{row.name}</td>
                  <td className="py-3 px-4 text-gray-600">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs">{row.cat}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{row.year}</td>
                  <td className="py-3 px-4 text-right text-primary hover:underline cursor-pointer">Sửa</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Contacts Table Mock */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 overflow-x-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Liên hệ mới</h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="font-medium py-3 px-4">Khách hàng</th>
                <th className="font-medium py-3 px-4">Quan tâm</th>
                <th className="font-medium py-3 px-4 text-right">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { name: "Lê Minh Trí", cat: "Sơn Dầu", status: "Chưa đọc" },
                { name: "Hoàng Thanh", cat: "Chân Dung", status: "Đã liên hệ" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{row.name}</td>
                  <td className="py-3 px-4 text-gray-600">{row.cat}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      row.status === 'Chưa đọc' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {row.status}
                    </span>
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
