export const categoriesMock = {
  "son-dau": {
    name: "Sơn Dầu",
    slug: "son-dau",
    description: "Nhịp điệu dạt dào của màu sắc và chất liệu",
    longDescription: "Tranh sơn dầu đòi hỏi sự kiên nhẫn và tỉ mỉ. Từng lớp màu được chồng xếp lên nhau, tạo nên chiều sâu không gian và cảm xúc. Đặc tính lâu khô giúp họa sĩ có đủ thời gian để pha trộn, chỉnh sửa và tạo ra những chuyển thể mượt mà nhất.",
    heroImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    creationProcess: [
      {
        step: 1,
        title: "Lên ý tưởng & Phác thảo",
        description: "Mọi bức tranh đều bắt đầu từ một cảm xúc hoặc một ý niệm dang dở. Bức phác thảo đầu tiên thường được thực hiện ngay trên toan bằng chì hoặc trực tiếp bằng cọ pha màu loãng để định hình bố cục tổng thể.",
        image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b"
      },
      {
        step: 2,
        title: "Lót nền (Underpainting)",
        description: "Bước lót nền rất quan trọng để xác định tông màu chủ đạo và mảng tối sáng của toàn bộ bức tranh. Tôi thường dùng những màu sắc ấm áp nhưng đơn sắc ở giai đoạn này.",
        image: "https://images.unsplash.com/photo-1563820258-0ceaefe93165"
      },
      {
        step: 3,
        title: "Đắp lớp màu (Color Layering)",
        description: "Đây là giai đoạn thú vị nhất. Tấm toan dần được lấp đầy bằng những nét cọ dày dặn (impasto). Màu sơn lướt trên bề mặt tạo nên những cấu trúc không gian ba chiều sống động.",
        image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb"
      },
      {
        step: 4,
        title: "Hoàn thiện chi tiết & Glazing",
        description: "Giai đoạn cuối với bề mặt sơn lỏng và trong suốt phủ lên (glazing) giúp liên kết các mảng màu và tạo độ sâu. Các chi tiết nhỏ như tia sáng, ánh mắt được tỉa tót kỹ lưỡng.",
        image: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee"
      }
    ],
    paintings: Array.from({ length: 8 }).map((_, i) => ({
      id: `sd-${i}`,
      title: `Bản Sonate Mùa Thu ${i + 1}`,
      size: "60x80cm",
      year: 2023,
      image: `https://images.unsplash.com/photo-${1500000000000 + i * 1234567}` // Dummy dynamic images
    }))
  },
  "tranh-chu": {
    name: "Tranh Chữ",
    slug: "tranh-chu",
    description: "Gửi gắm tâm ý qua từng nét cọ thư pháp",
    longDescription: "Sự kết hợp giữa nghệ thuật viết chữ truyền thống và tư duy thị giác hiện đại. Mỗi nét chữ không chỉ mang ý nghĩa ngôn từ mà còn chứa đựng khí chất, tư tưởng của người cầm cọ.",
    heroImage: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54",
    creationProcess: [
      {
        step: 1,
        title: "Tĩnh Tâm & Gió Tự nhiên",
        description: "Quá trình bắt đầu bằng việc mài mực và kiểm soát hơi thở. Khác với vẽ tranh thông thường, thư pháp đòi hỏi một trạng thái tinh thần tuyệt đối tập trung.",
        image: "https://images.unsplash.com/photo-1563820258-0ceaefe93165"
      },
      {
        step: 2,
        title: "Múa Cọ Chuyển Ý",
        description: "Thời khắc hạ bút là lúc toàn bộ năng lượng được dồn vào ngòi cọ. Tốc độ, lực và hướng đi của bút phải linh hoạt, có cương có nhu.",
        image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b"
      }
    ],
    paintings: Array.from({ length: 4 }).map((_, i) => ({
      id: `tc-${i}`,
      title: `Nhẫn & Tâm ${i + 1}`,
      size: "40x60cm",
      year: 2024,
      image: `https://images.unsplash.com/photo-${1510000000000 + i * 1234567}`
    }))
  },
  "chan-dung": {
    name: "Chân Dung",
    slug: "chan-dung",
    description: "Khắc họa thần thái và vẻ đẹp nội tâm",
    longDescription: "Mỗi khuôn mặt ẩn chứa một câu chuyện và hàng nghìn cảm xúc phức tạp. Hội họa chân dung với tôi là một cuộc đối thoại không lời giữa họa sĩ và nhân vật, nhằm lưu giữ khoảnh khắc vĩnh cửu.",
    heroImage: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb",
    creationProcess: [
      {
        step: 1,
        title: "Quan Sát & Ghi Chép",
        description: "Lắng nghe và quan sát thần sắc của nhân vật dưới các góc độ ánh sáng khác nhau để bắt được góc mặt bộc lộ rõ nhất cái hồn của họ.",
        image: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee"
      },
      {
        step: 2,
        title: "Khắc Họa Thần Thái",
        description: "Đôi mắt là phần tốn nhiều thời gian nhất. Một ánh mắt có chiều sâu sẽ làm bừng sáng và quy định sức sống cho toàn bộ tác phẩm chân dung.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f"
      }
    ],
    paintings: Array.from({ length: 6 }).map((_, i) => ({
      id: `cd-${i}`,
      title: `Mảnh Quá Khứ ${i + 1}`,
      size: "50x70cm",
      year: 2023,
      image: `https://images.unsplash.com/photo-${1520000000000 + i * 1234567}`
    }))
  }
};
