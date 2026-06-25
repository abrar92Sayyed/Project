import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function AssetAllocation() {
  const assets = [
    ["Laptop", "Dell Latitude 5420", "Assigned", "Good"],
    ["ID Card", "Employee ID Card", "Pending", "-"],
    ["Email Account", "candidate@moriah.com", "Created", "Active"],
    ["Software License", "VS Code, Git, Slack", "Pending", "-"],
    ["Access Card", "Office Access", "Pending", "-"],
  ];

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />
        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/training-assignment">Training</Link></li>
          <li className="active">Assets</li>
          <li><Link to="/application-tracking">Tracking</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>Asset Allocation</h2>
          <p>Dashboard / Assets</p>

          <table className="interview-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Details</th>
                <th>Status</th>
                <th>Condition</th>
              </tr>
            </thead>

            <tbody>
              {assets.map((item, index) => (
                <tr key={index}>
                  <td>{item[0]}</td>
                  <td>{item[1]}</td>
                  <td>
                    <span className={
                      item[2] === "Assigned" || item[2] === "Created"
                        ? "status verified"
                        : "status pending"
                    }>
                      {item[2]}
                    </span>
                  </td>
                  <td>{item[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="handover-box">
            <h3>Asset Handover Checklist</h3>
            <label><input type="checkbox" /> I received the assigned assets in good condition.</label>
            <button className="green-btn">Confirm Handover</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AssetAllocation;