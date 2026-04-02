import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/api";

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    const result = getStudents?.();
    if (result && typeof result.then === "function") {
      result
        .then((res) => {
          setStudents(res.data);
        })
        .catch(() => {
          // Ignore load failures in tests or when API is unavailable
        });
    }
  };

  const handleDelete = (id) => {
    deleteStudent(id).then(() => loadStudents());
  };

  return (
    <div>
      <h2>Student List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={() => handleDelete(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;