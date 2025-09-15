"use client"
import styles from "./page.module.css";
import { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null); 

  useEffect(() => {
    fetch("/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !age) {
      alert("Please enter both name and age");
      return;
    }

    if (editId) {
    
      const res = await fetch(`/users/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age }),
      });

      const updatedUser = await res.json();
      setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
      setEditId(null);
    } 
    else {
      
      const res = await fetch("/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age }),
      });

      const newUser = await res.json();
      setUsers([...users, newUser]);
    }

    setName("");
    setAge("");
  };

  const handleEdit = (user) => {
    setName(user.name);
    setAge(user.age);
    setEditId(user.id); 
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      await fetch(`/users/${id}`, { method: "DELETE" });
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>User Management</h1>
      
      <div className={styles.cards}>
        {users.map((user, index) => (
          <div key={user.id} className={styles.card}>
            <h3>{index + 1}.</h3>
            <div>
              <h3> {user.name}</h3>
              <h5>Age: {user.age}</h5>
            </div>
            <div className="btns">
              <button
                onClick={() => handleEdit(user)}
                className={styles.buttonn}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(user.id)}
                className={styles.buttonn}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          value={name}
          placeholder="Enter name"
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
        />
        <input
          type="number"
          value={age}
          placeholder="Enter age"
          onChange={(e) => setAge(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          {editId ? "Update User" : "Add User"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
              setAge("");
            }}
            className={styles.button}
            style={{ background: "gray", marginLeft: "8px" }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}
