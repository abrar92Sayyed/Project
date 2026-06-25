import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function CandidatesList() {
  const [showForm, setShowForm] = useState(false);

  const [candidates, setCandidates] = useState(
    JSON.parse(localStorage.getItem("candidates")) || []
  );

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

  const saveCandidate = () => {
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const position = form.position.trim();
    const password = form.password.trim();

    if (!name || !email || !phone || !position || !password) {
      alert("Please fill all fields");
      return;
    }

    const exists = candidates.some(
      (candidate) => candidate.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      alert("Candidate email already exists");
      return;
    }

    const newCandidate = {
      id: "CAN-" + String(candidates.length + 1).padStart(3, "0"),
      name,
      email,
      phone,
      position,
      password,
      role: "candidate",
      status: "Applied",
      appliedOn: new Date().toLocaleDateString(),
    };

    const updatedCandidates = [...candidates, newCandidate];

    setCandidates(updatedCandidates);
    localStorage.setItem("candidates", JSON.stringify(updatedCandidates));

    setForm({
      name: "",
      email: "",
      phone: "",
      position: "",
      password: "",
    });

    setShowForm(false);
    alert("Candidate added successfully. Candidate can login with this email/password.");
  };

  const deleteCandidate = (id) => {
    const updatedCandidates = candidates.filter(
      (candidate) => candidate.id !== id
    );

    setCandidates(updatedCandidates);
    localStorage.setItem("candidates", JSON.stringify(updatedCandidates));
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("currentUser");
    window.location.href = "/";
  };

  return (
    <div className="candidate-page">
      <aside className="admin-sidebar">
        <img src={logo} alt="logo" className="sidebar-logo" />

        <ul>
          <li>
            <Link to="/admin-dashboard" className="menu-link">
              Dashboard
            </Link>
          </li>

          <li className="active">
            <Link to="/candidates" className="menu-link">
              Candidates
            </Link>
          </li>

          <li>
            <Link to="/admin-users" className="menu-link">
              Admin Users
            </Link>
          </li>

          <li>
            <Link to="/roles-permissions" className="menu-link">
              Roles & Permissions
            </Link>
          </li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-header">
          <div>
            <h2>Candidates</h2>
            <p>Admin can add candidates and create their login access</p>
          </div>

          <div>
            <Link to="/" className="home-icon">
              🏠
            </Link>

            <button className="logout-icon" onClick={logout}>
              ⏻
            </button>

            <button
              className="add-btn"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? "Close Form" : "Add Candidate"}
            </button>
          </div>
        </div>

        {showForm && (
          <div className="table-card add-form-card">
            <h3>Add New Candidate</h3>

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
              type="password"
              value={form.password}
              placeholder="Temporary Password"
              onChange={handleChange}
            />

            <button className="add-btn" onClick={saveCandidate}>
              Save Candidate
            </button>
          </div>
        )}

        <div className="table-card">
          <h3>Candidate List</h3>

          <table className="candidate-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email / Username</th>
                <th>Phone</th>
                <th>Position</th>
                <th>Status</th>
                <th>Applied On</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {candidates.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center" }}>
                    No candidates found
                  </td>
                </tr>
              ) : (
                candidates.map((candidate) => (
                  <tr key={candidate.id}>
                    <td>{candidate.id}</td>
                    <td>{candidate.name}</td>
                    <td>{candidate.email}</td>
                    <td>{candidate.phone}</td>
                    <td>{candidate.position}</td>
                    <td>
                      <span className="status uploaded">
                        {candidate.status}
                      </span>
                    </td>
                    <td>{candidate.appliedOn}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteCandidate(candidate.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default CandidatesList;