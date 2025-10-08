import React, { useState } from "react";
import users from "../data/users.json";
import UserDetailsModal from "./UserDetailsModal";

const AdminDashboard = () => {
  const students = users.filter(u => u.userType === "student");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const filtered = students.filter(
    s =>
      s.userName.toLowerCase().includes(search.toLowerCase()) ||
      s.subjects.some(sub => sub.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ color: "white", fontFamily: "Poppins, sans-serif", padding: "20px", backgroundColor: "#1e1e2f", minHeight: "100vh" }}>
      <h2>Admin Dashboard</h2>
      <input
        type="text"
        placeholder="Search by name or subject"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          width: "100%",
          marginBottom: "15px",
          backgroundColor: "#2a2a3d",
          color: "white"
        }}
      />

      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px", backgroundColor: "#2a2a3d", color: "white" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subjects</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(student => (
            <tr key={student.email}>
              <td>{student.userName}</td>
              <td>{student.email}</td>
              <td>{student.subjects.join(", ")}</td>
              <td>
                <button
                  onClick={() => setSelectedUser(student)}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "5px",
                    border: "none",
                    backgroundColor: "#2575fc",
                    color: "white",
                    cursor: "pointer"
                  }}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedUser && (
        <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
};

export default AdminDashboard;
