import { useState } from "react";
import "./Ex4.css";

export default function Ex4() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateName = (value: string) => {
    if (!value.trim()) {
      setNameError(" Trường này là bắt buộc");
    } else {
      setNameError("");
    }
  };

  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) {
      setEmailError(" Trường này là bắt buộc");
    } else if (!regex.test(value)) {
      setEmailError(" Email không hợp lệ");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    validateName(name);
    validateEmail(email);

    if (!nameError && !emailError && name && email) {
      alert("Gửi thành công!");
    }
  };

  const isFormValid = !nameError && !emailError && name && email;

  return (
    <div>
      <div className="form-container">
        <form onSubmit={handleSubmit} className="register-form">
          <h2 className="form-title">📝 Đăng ký thông tin</h2>

          <div className="form-group">
            <label>Họ tên</label>
            <input
              type="text"
              placeholder="Nhập họ tên..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={(e) => validateName(e.target.value)}
            />
            {nameError && <p className="error"> {nameError}</p>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={(e) => validateEmail(e.target.value)}
            />
            {emailError && <p className="error"> {emailError}</p>}
          </div>

          <button type="submit" disabled={!isFormValid} className="submit-btn">
            Gửi
          </button>
        </form>
      </div>
    </div>
  );
}
