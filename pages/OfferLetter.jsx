import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function OfferLetter() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />

        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/resume-upload">Resume</Link></li>
          <li><Link to="/interview-tracker">Interviews</Link></li>
          <li className="active">Offer Letter</li>
          <li><Link to="/nda-acceptance">NDA</Link></li>
          <li><Link to="/document-verification">Documents</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card offer-card">
          <h2>Offer Letter</h2>
          <p>Dashboard / Offer Letter</p>

          <div className="offer-box">
            <h3>Moriah Tech Labs</h3>
            <p><b>Candidate Name:</b> {currentUser?.name || "Rahul Verma"}</p>
            <p><b>Position:</b> {currentUser?.position || "PHP Developer"}</p>
            <p><b>Department:</b> Software Development</p>
            <p><b>Salary:</b> ₹3,60,000 / Year</p>
            <p><b>Joining Date:</b> 01 July 2026</p>
            <p><b>Reporting Manager:</b> HR Manager</p>
            <p><b>Work Location:</b> Pune, Maharashtra</p>

            <div className="offer-actions">
              <button className="green-btn">Accept Offer</button>
              <button className="delete-btn">Reject Offer</button>
              <button className="blue-btn">Download PDF</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OfferLetter;