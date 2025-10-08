import React from "react";

const StudentDashboard = ({ user }) => {
  return (
    <div style={{ color: "white", fontFamily: "Poppins, sans-serif" }}>
      <h2>Student Dashboard</h2>
      <p><b>Name:</b> {user.userName}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Standard:</b> {user.standard}</p>
      <p><b>Language:</b> {user.language}</p>
      <p><b>Address:</b> {user.address}</p>
      <p><b>Subjects:</b> {user.subjects.join(", ")}</p>
    </div>
  );
};

export default StudentDashboard;

