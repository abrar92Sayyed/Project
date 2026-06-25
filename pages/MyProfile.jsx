import { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function MyProfile() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const [photo, setPhoto] = useState(localStorage.getItem("profilePhoto") || "");

  const uploadPhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPhoto(imageUrl);
      localStorage.setItem("profilePhoto", imageUrl);
    }
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("currentUser");
    window.location.href = "/";
  };

  return (
    <div className="candidate-dashboard">
      <aside className="candidate-sidebar">
        <img src={logo} alt="logo" className="candidate-logo" />

        <ul>
          <li><Link to="/candidate-dashboard">Dashboard</Link></li>
          <li className="active"><Link to="/my-profile">My Profile</Link></li>
          <li><Link to="/resume-upload">Resume</Link></li>
          <li><Link to="/interview-tracker">Interviews</Link></li>
          <li><Link to="/offer-letter">Offer Letter</Link></li>
          <li><Link to="/nda-acceptance">NDA</Link></li>
          <li><Link to="/document-verification">Documents</Link></li>
          <li><Link to="/onboarding-checklist">Onboarding</Link></li>
          <li><Link to="/training-assignment">Training</Link></li>
          <li><Link to="/asset-allocation">Assets</Link></li>
        </ul>
      </aside>

      <main className="candidate-main">
        <header className="candidate-top">
          <img src={logo} alt="logo" />

          <div className="candidate-user">
            <Link to="/" className="home-icon">🏠</Link>
            <button className="logout-icon" onClick={logout}>⏻</button>
            <span>👤 {currentUser?.name || "Candidate"}</span>
          </div>
        </header>

        <div className="candidate-card profile-main-card">
          <div className="profile-header">
            <div className="profile-photo-box">
              {photo ? (
                <img src={photo} alt="Profile" />
              ) : (
                <div className="profile-avatar">👤</div>
              )}

              <label className="upload-photo-btn">
                Upload Photo
                <input type="file" accept="image/*" onChange={uploadPhoto} />
              </label>
            </div>

            <div>
              <h2>{currentUser?.name || "Candidate Name"}</h2>
              <p>{currentUser?.position || "Position Applied"}</p>
              <span className="status verified">{currentUser?.status || "Applied"}</span>
            </div>
          </div>

          <div className="profile-tabs">
            <span className="active">Profile</span>
            <span>Education</span>
            <span>Experience</span>
            <span>Interviews</span>
            <span>Documents</span>
            <span>Notes</span>
          </div>

          <h3 className="section-title">Personal Information</h3>

          <div className="profile-grid">
            <div className="profile-item"><label>Candidate ID</label><p>{currentUser?.id || "N/A"}</p></div>
            <div className="profile-item"><label>Full Name</label><p>{currentUser?.name || "N/A"}</p></div>
            <div className="profile-item"><label>Email</label><p>{currentUser?.email || "N/A"}</p></div>
            <div className="profile-item"><label>Phone</label><p>{currentUser?.phone || "N/A"}</p></div>
            <div className="profile-item"><label>Position</label><p>{currentUser?.position || "N/A"}</p></div>
            <div className="profile-item"><label>Applied On</label><p>{currentUser?.appliedOn || "N/A"}</p></div>
            <div className="profile-item"><label>Source</label><p>LinkedIn</p></div>
            <div className="profile-item"><label>Experience</label><p>2.5 Years</p></div>
            <div className="profile-item"><label>Qualification</label><p>B.Tech / BCS</p></div>
            <div className="profile-item"><label>Role</label><p>{currentUser?.role || "candidate"}</p></div>
          </div>

          <div className="profile-actions">
            <button className="blue-btn">Edit Profile</button>
            <button className="green-btn">Download Resume</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MyProfile;