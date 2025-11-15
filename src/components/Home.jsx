const Home = () => {
  return (
    <>
      <div className="home-container mx-2">
        <div className="mt-3">
          <br />
          Yêu cầu:
        </div>
        <div>Sử dụng API từ trang web https://reqres.in/ để tạo website.</div>
        <div>
          Sử sụng thư viện React để tạo một màn hình website cơ bản gồm các chức
          năng
        </div>
        <ul>
          <li>1. Đăng nhập</li>
          <li>2. Thêm User</li>
          <li>3. Sửa User </li>
          <li>4. Xóa User </li>
          <li>5. Hiển thị tất cả các User</li>
          <li>6. Tìm kiếm theo Id</li>
          <li>7. Sắp xếp theo First Name</li>
          <li>8. Import user từ file csv </li>
          <li>9. Export user ra file csv</li>
        </ul>
        <div>
          Tự do tùy chỉnh html, css để có một website nhẹ nhàng, khoa học và đẹp
        </div>
        <div>Commit và đẩy code lên github public</div>
        <div>Triển khai heroku để demo</div>
      </div>
    </>
  );
};
export default Home;
