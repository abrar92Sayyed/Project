import { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function DocumentVerification() {
  const [documents, setDocuments] = useState([
    { name: "Aadhaar / National ID", file: "Not Uploaded", status: "Pending" },
    { name: "PAN / Tax ID", file: "Not Uploaded", status: "Pending" },
    { name: "Passport", file: "Not Uploaded", status: "Pending" },
    { name: "Education Certificate", file: "Not Uploaded", status: "Pending" },
    { name: "Experience Letter", file: "Not Uploaded", status: "Pending" },
    { name: "Bank Details", file: "Not Uploaded", status: "Pending" },
    { name: "Photo", file: "Not Uploaded", status: "Pending" },
  ]);

  const uploadFile = (index, e) => {
    const file = e.target.files[0];

    if (file) {
      const updated = [...documents];
      updated[index].file = file.name;
      updated[index].status = "Uploaded";
      setDocuments(updated);
    }
  };

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />

        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li><Link to="/resume-upload">Resume</Link></li>
          <li><Link to="/interview-tracker">Interviews</Link></li>
          <li><Link to="/offer-letter">Offer Letter</Link></li>
          <li><Link to="/nda-acceptance">NDA</Link></li>
          <li className="active">Documents</li>
        </ul>
      </aside>

      <main className="candidate-main">
        <div className="candidate-card">
          <h2>Document Verification</h2>
          <p>Dashboard / Documents</p>

          <div className="table-card">
            <table className="candidate-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>File</th>
                  <th>Status</th>
                  <th>Upload</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {documents.map((doc, index) => (
                  <tr key={index}>
                    <td>{doc.name}</td>
                    <td>{doc.file}</td>
                    <td>
                      <span className={`status ${doc.status.toLowerCase()}`}>
                        {doc.status}
                      </span>
                    </td>
                    <td>
                      <input type="file" onChange={(e) => uploadFile(index, e)} />
                    </td>
                    <td>
                      <button className="view-btn">View</button>
                      <button className="download-btn">Download</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DocumentVerification;