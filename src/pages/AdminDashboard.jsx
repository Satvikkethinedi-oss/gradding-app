import { useState, useEffect } from "react";

function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [fileData, setFileData] = useState(null);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("assignments")) || [];
    setAssignments(stored);
  }, []);

  // Convert file to Base64
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFileData({
        name: file.name,
        data: reader.result,
      });
    };
    reader.readAsDataURL(file);
  };

  // Upload assignment
  const handleUpload = () => {
    if (!title || !deadline) {
      alert("Please fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      deadline,
      file: fileData,
      submissions: [],
    };

    const updated = [...assignments, newAssignment];

    localStorage.setItem("assignments", JSON.stringify(updated));
    setAssignments(updated);

    alert("Assignment Uploaded Successfully");

    setTitle("");
    setDeadline("");
    setFileData(null);
  };

  // Delete assignment
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this assignment?"
    );
    if (!confirmDelete) return;

    const updated = assignments.filter((a) => a.id !== id);
    localStorage.setItem("assignments", JSON.stringify(updated));
    setAssignments(updated);

    alert("Assignment Deleted Successfully");
  };

  // Grade submission
  const handleGrade = (assignmentId, studentEmail, grade) => {
    if (!grade) {
      alert("Enter grade first");
      return;
    }

    const updated = assignments.map((a) => {
      if (a.id === assignmentId) {
        return {
          ...a,
          submissions: a.submissions.map((s) =>
            s.student === studentEmail
              ? { ...s, grade: grade, tempGrade: "" }
              : s
          ),
        };
      }
      return a;
    });

    localStorage.setItem("assignments", JSON.stringify(updated));
    setAssignments(updated);

    alert("Grade Submitted Successfully");
  };

  return (
    <div>
      <h1>Teacher Dashboard</h1>

      <h2>Upload Assignment</h2>

      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <input type="file" onChange={handleFileChange} />

      <button onClick={handleUpload}>
        Upload Assignment
      </button>

      <hr />

      <h2>Assignments</h2>

      {assignments.length === 0 ? (
        <p>No assignments available</p>
      ) : (
        assignments.map((a) => (
          <div
            key={a.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "15px",
            }}
          >
            <h3>{a.title}</h3>
            <p>Deadline: {a.deadline}</p>

            <p>
              File:{" "}
              {a.file ? (
                <a href={a.file.data} download={a.file.name}>
                  {a.file.name}
                </a>
              ) : (
                "No file uploaded"
              )}
            </p>

            <button
              onClick={() => handleDelete(a.id)}
              style={{
                backgroundColor: "red",
                color: "white",
                marginBottom: "10px",
              }}
            >
              Delete Assignment
            </button>

            <h4>Submissions</h4>

            {a.submissions.length === 0 ? (
              <p>No submissions yet</p>
            ) : (
              a.submissions.map((s, index) => (
                <div key={index} style={{ marginBottom: "10px" }}>
                  <p>Student: {s.student}</p>

                  <p>
                    File:{" "}
                    <a href={s.file.data} download={s.file.name}>
                      {s.file.name}
                    </a>
                  </p>

                  <p>Grade: {s.grade || "Not graded"}</p>

                  <input
                    type="text"
                    placeholder="Enter Grade"
                    value={s.tempGrade || ""}
                    onChange={(e) => {
                      const updated = assignments.map((assignment) => {
                        if (assignment.id === a.id) {
                          return {
                            ...assignment,
                            submissions: assignment.submissions.map((sub) =>
                              sub.student === s.student
                                ? {
                                    ...sub,
                                    tempGrade: e.target.value,
                                  }
                                : sub
                            ),
                          };
                        }
                        return assignment;
                      });
                      setAssignments(updated);
                    }}
                  />

                  <button
                    onClick={() =>
                      handleGrade(a.id, s.student, s.tempGrade)
                    }
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "green",
                      color: "white",
                    }}
                  >
                    Submit Grade
                  </button>
                </div>
              ))
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;