import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function AddCandidate() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addCandidate = () => {
    if (!form.name || !form.email || !form.phone || !form.position || !form.password) {
      alert("Please fill all fields");
      return;
    }

    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];

    const exists = candidates.some((c) => c.email === form.email);
    if (exists) {
      alert("Candidate already exists");
      return;
    }

    const newCandidate = {
      id: "CAN-" + String(candidates.length + 1).padStart(3, "0"),
      name: form.name,
      email: form.email,
      phone: form.phone,
      position: form.position,
      password: form.password,
      role: "candidate",
      status: "Applied",
      appliedOn: new Date().toLocaleDateString(),
    };

    const updated = [...candidates, newCandidate];
    localStorage.setItem("candidates", JSON.stringify(updated));

    alert("Candidate added successfully");

    setForm({
      name: "",
      email: "",
      phone: "",
      position: "",
      password: "",
    });
  };

  return (
    <div className="candidate-page">
      <aside className="admin-sidebar">
        <img src={logo} alt="logo" className="sidebar-logo" />

        <ul>
          <li><Link to="/admin-dashboard" className="menu-link">Dashboard</Link></li>
          <li><Link to="/candidates" className="menu-link">Candidates</Link></li>
          <li className="active"><Link to="/add-candidate" className="menu-link">Add Candidate</Link></li>
          <li><Link to="/admin-users" className="menu-link">Admin Users</Link></li>
          <li><Link to="/roles-permissions" className="menu-link">Roles & Permissions</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-header">
          <div>
            <h2>Add Candidate</h2>
            <p>Admin can create candidate login credentials</p>
          </div>

          <Link to="/" className="home-icon">🏠</Link>
        </div>

        <div className="table-card add-form-card">
          <h3>Candidate Details</h3>

          <input
            className="admin-input"
            name="name"
            value={form.name}
            placeholder="Full Name"
            onChange={handleChange}
          />

          <input
            className="admin-input"
            name="email"
            value={form.email}
            placeholder="Email / Username"
            onChange={handleChange}
          />

          <input
            className="admin-input"
            name="phone"
            value={form.phone}
            placeholder="Phone Number"
            onChange={handleChange}
          />

          <input
            className="admin-input"
            name="position"
            value={form.position}
            placeholder="Position Applied"
            onChange={handleChange}
          />

          <input
            className="admin-input"
            name="password"
            value={form.password}
            placeholder="Temporary Password"
            onChange={handleChange}
          />

          <button className="add-btn" onClick={addCandidate}>
            Add Candidate
          </button>
        </div>
      </main>
    </div>
  );
}

export default AddCandidate;