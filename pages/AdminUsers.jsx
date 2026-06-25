import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function AdminUsers() {
  const [admins, setAdmins] = useState(
    JSON.parse(localStorage.getItem("admins")) || []
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addAdmin = () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    const exists = admins.some((admin) => admin.email === form.email);

    if (exists) {
      alert("This admin email already exists");
      return;
    }

    const newAdmin = {
      id: "ADM-" + String(admins.length + 1).padStart(3, "0"),
      name: form.name,
      email: form.email,
      password: form.password,
      role: "admin",
    };

    const updatedAdmins = [...admins, newAdmin];

    setAdmins(updatedAdmins);
    localStorage.setItem("admins", JSON.stringify(updatedAdmins));

    setForm({
      name: "",
      email: "",
      password: "",
    });

    alert("New admin created successfully");
  };

  const deleteAdmin = (id) => {
    if (id === "ADM-001") {
      alert("Super Admin cannot be deleted");
      return;
    }

    const updatedAdmins = admins.filter((admin) => admin.id !== id);

    setAdmins(updatedAdmins);
    localStorage.setItem("admins", JSON.stringify(updatedAdmins));
  };

  return (
    <div className="candidate-page">
      <aside className="admin-sidebar">
        <img src={logo} alt="logo" className="sidebar-logo" />

        <ul>
          <li>
            <Link to="/admin-dashboard" className="menu-link">Dashboard</Link>
          </li>

          <li>
            <Link to="/candidates" className="menu-link">Candidates</Link>
          </li>

          <li className="active">
            <Link to="/admin-users" className="menu-link">Admin Users</Link>
          </li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-header">
          <div>
            <h2>Admin Users</h2>
            <p>Only admin can create another admin</p>
          </div>
        </div>

        <div className="admin-user-grid">
          <div className="table-card">
            <h3>Add New Admin</h3>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Admin Full Name"
              className="admin-input"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Admin Email"
              className="admin-input"
            />

            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Admin Password"
              className="admin-input"
            />

            <button onClick={addAdmin} className="add-btn">
              Create Admin
            </button>
          </div>

          <div className="table-card">
            <h3>Admin List</h3>

            <table className="candidate-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id}>
                    <td>{admin.id}</td>
                    <td>{admin.name}</td>
                    <td>{admin.email}</td>
                    <td>
                      <span className="status uploaded">{admin.role}</span>
                    </td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteAdmin(admin.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminUsers;