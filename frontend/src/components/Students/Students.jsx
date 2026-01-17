import React, { useEffect, useState } from "react";
import { StudentCard } from "../StudentCard";
import { AddStudentModal } from "../AddStudentModal";

export const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      });
  }, []);

  const deleteStudent = async (id) => {
    await fetch(`http://localhost:3000/api/students/${id}`, {
      method: "DELETE",
    });

    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleStudentAdded = (student) => {
    setStudents((prev) => [...prev, student]);
  };

  if (loading) return <h2>Loading students...</h2>;

  return (
    <div className="students-container">
      <div className="students-header">
        <h1>Students</h1>
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Student
        </button>
      </div>

      {students.length === 0 ? (
        <p className="empty-msg">No students found</p>
      ) : (
        <div className="students-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={deleteStudent}
            />
          ))}
        </div>
      )}

      {showModal && (
        <AddStudentModal
          onClose={() => setShowModal(false)}
          onStudentAdded={handleStudentAdded}
        />
      )}
    </div>
  );
};
