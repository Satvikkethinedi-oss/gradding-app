import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Register */}
      <Route path="/register" element={<Register />} />

      {/* Admin Protected Route */}
      <Route
        path="/admin"
        element={
          user && user.role === "admin"
            ? <AdminDashboard />
            : <Navigate to="/" />
        }
      />

      {/* Student Protected Route */}
      <Route
        path="/student"
        element={
          user && user.role === "student"
            ? <StudentDashboard />
            : <Navigate to="/" />
        }
      />
    </Routes>
  );
}

export default App;