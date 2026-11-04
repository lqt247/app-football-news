export default function Login() {
  return (
<div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center">
  <h2 className="mb-3">Đăng Nhập Hệ Thống</h2>
  <form className="w-100" style={{ maxWidth: 320 }}>
    <input className="form-control mb-2" type="text" placeholder="Tài khoản" />
    <input className="form-control mb-3" type="password" placeholder="Mật khẩu" />
    <button className="btn btn-primary w-100" type="submit">Đăng nhập</button>
  </form>
</div>
  );
}
