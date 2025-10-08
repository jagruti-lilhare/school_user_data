import React from "react";

const UserDetailsModal = ({ user, onClose }) => (
  <div className="modal-backdrop">
    <div className="modal">
      <h3>{user.userName}'s Details</h3>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Language:</b> {user.language}</p>
      <p><b>Address:</b> {user.address}</p>
      <p><b>Standard:</b> {user.standard}</p>
      <p><b>Subjects:</b> {user.subjects.join(", ")}</p>
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);

export default UserDetailsModal;
