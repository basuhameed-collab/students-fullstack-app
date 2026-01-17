import React from "react";
import "./StudentCard.css";

export const StudentCard = ({ student, onDelete }) => {
  return (
    <div className="student-card">
      <h3>
        {student.firstName} {student.lastName}
      </h3>

      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Gender:</strong> {student.gender}</p>
      <p><strong>City:</strong> {student.city}</p>

      <button
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </div>
  );
};
