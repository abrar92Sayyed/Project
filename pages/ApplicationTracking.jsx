import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function ApplicationTracking() {
  const tracking = [
    ["Application Submitted", "Completed"],
    ["Profile Shortlisted", "Completed"],
    ["Interview Scheduled", "In Progress"],
    ["Offer Letter Sent", "Pending"],
    ["NDA Accepted", "Pending"],
    ["Documents Verified", "Pending"],
    ["Onboarding Started", "Pending"],
  ];

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />
        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/resume-upload">Resume</Link></li>
          <li><Link to="/interview-tracker">Interviews</Link></li>
          <li className="active">Tracking</li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>Application Tracking</h2>
          <p>Dashboard / Application Tracking</p>

          <div className="tracking-timeline">
            {tracking.map((item, index) => (
              <div className="tracking-item" key={index}>
                <div className={
                  item[1] === "Completed"
                    ? "track-dot completed"
                    : item[1] === "In Progress"
                    ? "track-dot active"
                    : "track-dot"
                }></div>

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

export default ApplicationTracking;