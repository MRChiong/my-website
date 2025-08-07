import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <aside className="sidebar">
        <div className="logo">
          <img src="peksur.png" alt="Logo" />
          <span>Student Discipline System</span>
        </div>
        <nav>
          <ul>
            <li>Dashboard</li>
            <li>Student/Incident Management</li>
            <li>Violation Management</li>
            <li>Sanction Management</li>
            <li>Department Management</li>
            <li>Grade Management</li>
            <li>Section Management</li>
            <li>Strand Management</li>
            <li className="active">User Management</li>
            <li>Report Management</li>
          </ul>
        </nav>
      </aside>
      <main className="main-content">
        <header className="header">
          <h1>User Management</h1>
          <div className="user-info">
            <span>OSA</span>
          </div>
        </header>
        <section className="content">
          <div className="search-add">
            <input type="text" placeholder="Search..." />
            <button className="add-button">Add User +</button>
          </div>
          <div className="user-card">
            <img src="peksur.png" alt="RCC" className="user-avatar" />
            <div className="user-details">
              <strong>RCC</strong>
              <span>OSA</span>
              <span className="role">ADMIN</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;