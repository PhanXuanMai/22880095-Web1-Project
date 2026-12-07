// ===== Cấu hình kết nối Supabase =====
const SUPABASE_URL = "https://vztcubrvmkgkhytbsfen.supabase.co";   // Địa chỉ project Supabase
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ6dGN1YnJ2bWtna2h5dGJzZmVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MzcyMjEsImV4cCI6MjExMjAxMzIyMX0.tXtu2oWNRx5BSS8PJCkfz3VYCmGdgm5lVGZQS3OqZ3c";   // Key công khai (anon), đặt trong dấu nháy

// Lấy hàm createClient từ thư viện supabase-js (đã nạp bằng thẻ <script> CDN trong HTML)
const { createClient } = supabase;

// Tạo đối tượng client, các file JS khác dùng biến này để đọc/ghi dữ liệu
const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== Hàm kiểm tra kết nối (chạy thử) =====
async function testConnection() {
  const { data, error } = await client
    .from("products")      // ⚠ Đổi thành tên bảng thật của bạn trên Supabase
    .select("*")           // Lấy tất cả cột
    .limit(5);             // Chỉ lấy 5 dòng để thử

  if (error) {
    console.error("❌ Lỗi Supabase:", error.message);   // In lỗi ra Console (F12)
  } else {
    console.log("✅ Kết nối OK, dữ liệu:", data);        // In dữ liệu ra Console
  }
}

testConnection();   // Gọi hàm kiểm tra khi trang vừa tải