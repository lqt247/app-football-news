import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSend = () => {
    // kiem tra du lieu
    if (name === "") {
      setError("Vui lòng nhập họ tên.");
      return;
    }
    if (email.includes("@") === false) {
      setError("Email không hợp lệ.");
      return;
    }
    if (message === "") {
      setError("Vui lòng nhập nội dung.");
      return;
    }

    // gui gia: xoa form va bao thanh cong
    setError("");
    setName("");
    setEmail("");
    setMessage("");
    alert("Đã gửi tin nhắn, cảm ơn bạn!");
  };

  return (
    <div className="container py-4" style={{ maxWidth: 640 }}>
      <h1 className="mb-3">Liên hệ</h1>

      {error !== "" && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3">
        <label className="form-label">Họ tên</label>
        <input
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Nội dung</label>
        <textarea
          className="form-control"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button className="btn btn-success" onClick={handleSend}>
        Gửi tin nhắn
      </button>
    </div>
  );
}