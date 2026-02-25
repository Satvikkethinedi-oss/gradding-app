import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // 🔐 ADMIN LOGIN
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem(
        "user",
        JSON.stringify({ email: "admin@gmail.com", role: "admin" })
      );

      navigate("/admin");
      window.location.reload(); // IMPORTANT
      return;
    }

    // 👨‍🎓 STUDENT LOGIN
    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    const validStudent = students.find(
      (student) =>
        student.email === email &&
        student.password === password
    );

    if (validStudent) {
      localStorage.setItem(
        "user",
        JSON.stringify({ email, role: "student" })
      );

      navigate("/student");
      window.location.reload(); // IMPORTANT
    } else {
      alert("Invalid Credentials or Not Registered");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>

      <br />

      <p>
        Not registered? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}

export default Login;