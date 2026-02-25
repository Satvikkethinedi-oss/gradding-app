import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Grades() {
  const [mySubmissions, setMySubmissions] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("submissions")) || [];
    const filtered = stored.filter(
      (s) => s.studentEmail === user?.email
    );
    setMySubmissions(filtered);
  }, [user]);

  return (
    <div>
      <h2>Your Grades</h2>

      {mySubmissions.map((s, index) => (
        <div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><strong>Title:</strong> {s.title}</p>
          <p><strong>Grade:</strong> {s.grade || "Not graded yet"}</p>
          <p><strong>Feedback:</strong> {s.feedback || "No feedback yet"}</p>
        </div>
      ))}
    </div>
  );
}

export default Grades;