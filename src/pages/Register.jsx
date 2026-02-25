import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    const alreadyExists = students.find(
      (s) => s.email === email
    );

    if (alreadyExists) {
      alert("Student already registered");
      return;
    }

    const newStudent = { email, password };

    localStorage.setItem(
      "students",
      JSON.stringify([...students, newStudent])
    );

    alert("Student Registered Successfully");
    navigate("/");
  };

  return (
    <div>
      <h2>Student Register</h2>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

export default Register;