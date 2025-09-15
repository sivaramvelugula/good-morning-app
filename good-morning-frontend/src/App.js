import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [users, setUsers] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        const newUser = await res.json();
        setUsers([...users, newUser]);
        setForm({ name: "", phone: "", email: "" });
        alert(`Good Morning, ${newUser.name}!`);
      } else {
        alert("Failed to save user. Please check backend.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="app-container">
      <div className="header">
        <h1>🌅 Good Morning</h1>
        <p>Enter your details and see them appear below!</p>
      </div>

      {/* Form */}
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <button type="submit">Submit</button>
        </form>
      </div>

      {/* Cards */}
      <div className="cards-container">
        {users.map((user, index) => (
          <div key={index} className="card">
            <h3>{user.name}</h3>
            <p>📞 {user.phone}</p>
            <p>✉️ {user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
