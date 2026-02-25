import { useState, useEffect } from "react";

function StudentDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState({});
  const user = JSON.parse(localStorage.getItem("user")) || {
    email: "student@test.com"
  };

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("assignments")) || [];
    setAssignments(stored);
  }, []);

  const handleFileChange = (assignmentId, e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedFiles((prev) => ({
        ...prev,
        [assignmentId]: {
          name: file.name,
          data: reader.result
        }
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (assignmentId) => {
    const fileToSubmit = selectedFiles[assignmentId];

    if (!fileToSubmit) {
      alert("Please choose a file first");
      return;
    }

    const updatedAssignments = assignments.map((assignment) => {
      if (assignment.id === assignmentId) {
        const alreadySubmitted = assignment.submissions.find(
          (sub) => sub.student === user.email
        );

        if (alreadySubmitted) {
          alert("You already submitted this assignment");
          return assignment;
        }

        return {
          ...assignment,
          submissions: [
            ...assignment.submissions,
            {
              student: user.email,
              file: fileToSubmit,
              grade: null
            }
          ]
        };
      }
      return assignment;
    });

    localStorage.setItem("assignments", JSON.stringify(updatedAssignments));
    setAssignments(updatedAssignments);

    alert("Assignment Submitted Successfully");
  };

  return (
    <div>
      <h1>Student Dashboard</h1>
      <h3>Total Assignments: {assignments.length}</h3>

      {assignments.length === 0 ? (
        <p>No assignments available</p>
      ) : (
        assignments.map((a) => {
          const mySubmission = a.submissions.find(
            (sub) => sub.student === user.email
          );

          return (
            <div
              key={a.id}
              style={{
                border: "1px solid black",
                padding: "10px",
                marginBottom: "15px"
              }}
            >
              <h3>{a.title}</h3>
              <p>Deadline: {a.deadline}</p>

              <p>
                Teacher File:{" "}
                {a.file ? (
                  <a href={a.file.data} download={a.file.name}>
                    {a.file.name}
                  </a>
                ) : (
                  "No file provided"
                )}
              </p>

              {!mySubmission && (
                <>
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(a.id, e)}
                  />

                  <button onClick={() => handleSubmit(a.id)}>
                    Submit Assignment
                  </button>
                </>
              )}

              {mySubmission && (
                <>
                  <p style={{ color: "blue" }}>
                    ✔ Submitted
                  </p>

                  <p>
                    Grade:{" "}
                    {mySubmission.grade ? (
                      <span style={{ color: "green", fontWeight: "bold" }}>
                        {mySubmission.grade}
                      </span>
                    ) : (
                      <span style={{ color: "red" }}>
                        Not graded
                      </span>
                    )}
                  </p>
                </>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default StudentDashboard;