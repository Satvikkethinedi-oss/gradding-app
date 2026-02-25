import { useState, useEffect } from "react";

function GradeAssignments() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("submissions")) || [];
    setSubmissions(stored);
  }, []);

  const handleUpdate = (index, grade, feedback) => {
    const updated = [...submissions];
    updated[index].grade = grade;
    updated[index].feedback = feedback;

    localStorage.setItem("submissions", JSON.stringify(updated));
    setSubmissions(updated);
    alert("Graded Successfully");
  };

  return (
    <div>
      <h2>Grade Assignments</h2>

      {submissions.map((s, index) => (
        <div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><strong>Title:</strong> {s.title}</p>
          <p><strong>Student:</strong> {s.studentEmail}</p>

          <input
            type="text"
            placeholder="Enter Grade"
            defaultValue={s.grade}
            id={`grade-${index}`}
          />
          <br /><br />

          <textarea
            placeholder="Enter Feedback"
            defaultValue={s.feedback}
            id={`feedback-${index}`}
          />
          <br /><br />

          <button
            onClick={() =>
              handleUpdate(
                index,
                document.getElementById(`grade-${index}`).value,
                document.getElementById(`feedback-${index}`).value
              )
            }
          >
            Save
          </button>
        </div>
      ))}
    </div>
  );
}

export default GradeAssignments;