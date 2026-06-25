import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function RolesPermissions() {
  const permissions = [
    ["Candidates", "Yes", "Yes", "Yes", "Yes"],
    ["Interviews", "Yes", "Yes", "Yes", "No"],
    ["Offer Letters", "Yes", "Yes", "Yes", "No"],
    ["Documents", "Yes", "No", "Yes", "No"],
    ["Onboarding", "Yes", "Yes", "Yes", "No"],
    ["Training", "Yes", "Yes", "Yes", "No"],
    ["Assets", "Yes", "Yes", "Yes", "No"],
    ["Admin Users", "Super Admin", "Super Admin", "Super Admin", "Super Admin"],
  ];

  return (
    <div className="candidate-page">
      <aside className="admin-sidebar">
        <img src={logo} alt="logo" className="sidebar-logo" />

        <ul>
          <li><Link to="/admin-dashboard" className="menu-link">Dashboard</Link></li>
          <li><Link to="/candidates" className="menu-link">Candidates</Link></li>
          <li><Link to="/add-candidate" className="menu-link">Add Candidate</Link></li>
          <li><Link to="/admin-users" className="menu-link">Admin Users</Link></li>
          <li className="active"><Link to="/roles-permissions" className="menu-link">Roles & Permissions</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-header">
          <div>
            <h2>Roles & Permissions</h2>
            <p>Access control for admin portal modules</p>
          </div>

          <Link to="/" className="home-icon">🏠</Link>
        </div>

        <div className="table-card">
          <table className="candidate-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>View</th>
                <th>Add</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {permissions.map((item, index) => (
                <tr key={index}>
                  <td>{item[0]}</td>
                  <td>{item[1]}</td>
                  <td>{item[2]}</td>
                  <td>{item[3]}</td>
                  <td>{item[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default RolesPermissions;