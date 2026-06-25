import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function OnboardingChecklist() {
  const checklist = [
    ["Offer Accepted", "Completed"],
    ["NDA Accepted", "Completed"],
    ["Documents Verified", "In Progress"],
    ["Employee ID Created", "Pending"],
    ["Email Account Created", "Pending"],
    ["Laptop Assigned", "Pending"],
    ["Training Assigned", "Pending"],
    ["HR Orientation Completed", "Pending"],
  ];

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />
        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/document-verification">Documents</Link></li>
          <li className="active">Onboarding</li>
          <li><Link to="/training-assignment">Training</Link></li>
          <li><Link to="/asset-allocation">Assets</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>Onboarding Checklist</h2>
          <p>Dashboard / Onboarding</p>

          <div className="progress-card">
            <h3>Overall Progress</h3>
            <div className="progress-line">
              <span style={{ width: "35%" }}></span>
            </div>
            <p>35% Completed</p>
          </div>

          <div className="checklist-grid">
            {checklist.map((item, index) => (
              <div className="checklist-item" key={index}>
                <span>{item[1] === "Completed" ? "✅" : item[1] === "In Progress" ? "⏳" : "⭕"}</span>
                <div>
                  <h4>{item[0]}</h4>
                  <p>{item[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default OnboardingChecklist;