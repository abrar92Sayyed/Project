import { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function NDAAcceptance() {
  const [accepted, setAccepted] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />

        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/resume-upload">Resume</Link></li>
          <li><Link to="/interview-tracker">Interviews</Link></li>
          <li><Link to="/offer-letter">Offer Letter</Link></li>
          <li className="active">NDA</li>
          <li><Link to="/document-verification">Documents</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>NDA Acceptance</h2>
          <p>Dashboard / NDA</p>

          <div className="nda-content">
            <h3>Non-Disclosure Agreement</h3>

            <p>
              I understand that during my association with Moriah Tech Labs, I may
              have access to confidential information. I agree not to share,
              disclose, copy, or misuse confidential company information.
            </p>

            <label className="check-row">
              <input
                type="checkbox"
                checked={accepted}
                onChange={() => setAccepted(!accepted)}
              />
              I have read and agree to the NDA terms.
            </label>

            <div className="form-grid">
              <div>
                <label>Candidate Name</label>
                <input value={currentUser?.name || "Rahul Verma"} readOnly />
              </div>

              <div>
                <label>Date</label>
                <input value={new Date().toLocaleDateString()} readOnly />
              </div>
            </div>

            <label>Digital Signature</label>
            <div className="signature-box">{currentUser?.name || "Rahul Verma"}</div>

            <button className="green-btn" disabled={!accepted}>
              Accept & Submit
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default NDAAcceptance;