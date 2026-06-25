import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function TrainingAssignment() {
  const trainings = [
    ["Company Orientation", "HR Team", "25 June 2026", "Completed", "100%"],
    ["HR Policies", "Sneha Joshi", "26 June 2026", "In Progress", "60%"],
    ["Technical Training", "Amit Sharma", "27 June 2026", "Pending", "0%"],
    ["Security Awareness", "IT Team", "28 June 2026", "Pending", "0%"],
    ["Tools Training", "Project Lead", "29 June 2026", "Pending", "0%"],
  ];

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />
        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/onboarding-checklist">Onboarding</Link></li>
          <li className="active">Training</li>
          <li><Link to="/asset-allocation">Assets</Link></li>
          <li><Link to="/application-tracking">Tracking</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>Training Assignment</h2>
          <p>Dashboard / Training</p>

          <table className="interview-table">
            <thead>
              <tr>
                <th>Training Name</th>
                <th>Trainer</th>
                <th>Date</th>
                <th>Status</th>
                <th>Progress</th>
              </tr>
            </thead>

            <tbody>
              {trainings.map((item, index) => (
                <tr key={index}>
                  <td>{item[0]}</td>
                  <td>{item[1]}</td>
                  <td>{item[2]}</td>
                  <td>
                    <span className={
                      item[3] === "Completed"
                        ? "status verified"
                        : item[3] === "In Progress"
                        ? "status uploaded"
                        : "status pending"
                    }>
                      {item[3]}
                    </span>
                  </td>
                  <td>{item[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="feedback-box">
            <h3>Training Feedback</h3>
            <textarea placeholder="Write your feedback here..."></textarea>
            <button className="blue-btn">Submit Feedback</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default TrainingAssignment;