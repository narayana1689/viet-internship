
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchUsers() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch user details");
      }

      const data = await response.json();

      setUsers(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">
      <header className="header">
        <h1>User Directory</h1>
        <p>React API Integration using Fetch and Async/Await</p>
      </header>

      <button className="refresh-btn" onClick={fetchUsers}>
        Refresh Users
      </button>

      {loading && <h2 className="loading">Loading users...</h2>}

      {error && (
        <div className="error">
          <p>{error}</p>
          <button onClick={fetchUsers}>Try Again</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <h2 className="count">
            Total Users: {users.length}
          </h2>

          <div className="user-grid">
            {users.map((user) => (
              <div className="user-card" key={user.id}>
                <h3>{user.name}</h3>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>City:</strong> {user.address.city}</p>
                <p><strong>Company:</strong> {user.company.name}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
