import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  // 🔥 Correct loadUsers function
  const loadUsers = () => {
    axios.get("http://localhost:3001/users")
      .then(res => {
        console.log("API DATA:", res.data);
        setUsers(res.data);
      })
      .catch(err => console.log(err));
  };

  // Load users only once
  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = { name, email };

    if (!editId) {
      axios.post("http://localhost:3001/users", user)
        .then(() => {
          loadUsers();
          setName("");
          setEmail("");
        });
    } else {
      axios.put(`http://localhost:3001/users/${editId}`, user)
        .then(() => {
          loadUsers();
          setEditId(null);
          setName("");
          setEmail("");
        });
    }
  };

  const deleteUser = (id) => {
    axios.delete(`http://localhost:3001/users/${id}`)
      .then(() => loadUsers());
  };

  const startEdit = (u) => {
    setEditId(u.id);
    setName(u.name);
    setEmail(u.email);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Simple CRUD (React + Node + SQL Server)</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>
      </form>

      <h3>User List</h3>

      {Array.isArray(users) && users.map((u) => (
        <div key={u.id} style={{ marginTop: "10px" }}>
          {u.id}. {u.name} — {u.email}
          <button onClick={() => startEdit(u)}>Edit</button>
          <button onClick={() => deleteUser(u.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
