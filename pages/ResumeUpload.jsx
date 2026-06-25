import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function ResumeUpload() {
  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />

        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li className="active">Resume</li>
          <li><Link to="/interview-tracker">Interviews</Link></li>
          <li><Link to="/offer-letter">Offer Letter</Link></li>
          <li><Link to="/nda-acceptance">NDA</Link></li>
          <li><Link to="/document-verification">Documents</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>Upload Resume</h2>
          <p>Dashboard / Resume</p>

          <div className="upload-box">
            <div className="upload-icon">☁️</div>
            <h3>Drag & drop your file here</h3>
            <p>Supported format: PDF, DOC, DOCX. Max 5MB</p>
            <input type="file" />
            <button className="blue-btn">Browse File</button>
          </div>

          <div className="uploaded-section">
            <h3>Uploaded Resume</h3>

            <div className="resume-item">
              <span>📄 Rahul_Verma_Resume.pdf</span>
              <div>
                <button className="view-btn">View</button>
                <button className="download-btn">Download</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ResumeUpload;