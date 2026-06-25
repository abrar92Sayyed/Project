import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function InterviewTracker() {
  const rounds = [
    ["Technical Round", "Amit Sharma", "18 May 2024, 10:00 AM", "Online", "Completed", "4.5/5"],
    ["HR Round", "Sneha Joshi", "20 May 2024, 11:00 AM", "Online", "Scheduled", "-"],
    ["Manager Round", "Raj Malhotra", "22 May 2024, 02:00 PM", "Offline", "Pending", "-"],
    ["Final Decision", "HR Team", "TBD", "-", "Pending", "-"],
  ];

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />

        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/resume-upload">Resume</Link></li>
          <li className="active">Interviews</li>
          <li><Link to="/offer-letter">Offer Letter</Link></li>
          <li><Link to="/nda-acceptance">NDA</Link></li>
          <li><Link to="/document-verification">Documents</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>Interview Tracker</h2>
          <p>Dashboard / Interviews</p>

          <table className="interview-table">
            <thead>
              <tr>
                <th>Round</th>
                <th>Interviewer</th>
                <th>Date & Time</th>
                <th>Mode</th>
                <th>Status</th>
                <th>Feedback</th>
              </tr>
            </thead>

            <tbody>
              {rounds.map((item, index) => (
                <tr key={index}>
                  <td>{item[0]}</td>
                  <td>{item[1]}</td>
                  <td>{item[2]}</td>
                  <td>{item[3]}</td>
                  <td>
                    <span className={
                      item[4] === "Completed"
                        ? "status verified"
                        : item[4] === "Scheduled"
                        ? "status uploaded"
                        : "status pending"
                    }>
                      {item[4]}
                    </span>
                  </td>
                  <td>{item[5]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="overall-status">
            <h3>Overall Status</h3>
            <p><strong>Interview Scheduled</strong></p>
            <p>Your next interview is on 20 May 2024 at 11:00 AM</p>
            <button className="blue-btn">View Details</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default InterviewTracker;