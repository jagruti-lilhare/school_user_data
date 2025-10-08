import React, { useState } from "react";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";

function App() {
  const [user, setUser] = useState(null);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="App">
      {user.userType === "admin" ? (
        <AdminDashboard />
      ) : (
        <StudentDashboard user={user} />
      )}
    </div>
  );
}

export default App;
