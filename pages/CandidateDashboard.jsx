import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function CandidateDashboard() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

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
          <li className="active">
            <Link to="/candidate-dashboard">Dashboard</Link>
          </li>

          <li>
            <Link to="/my-profile">My Profile</Link>
          </li>

          <li>
            <Link to="/resume-upload">Resume</Link>
          </li>

          <li>
            <Link to="/interview-tracker">Interviews</Link>
          </li>

          <li>
            <Link to="/offer-letter">Offer Letter</Link>
          </li>

          <li>
            <Link to="/nda-acceptance">NDA</Link>
          </li>

          <li>
            <Link to="/document-verification">Documents</Link>
          </li>

          <li>
            <Link to="/onboarding-checklist">Onboarding</Link>
          </li>

          <li>
            <Link to="/training-assignment">Training</Link>
          </li>

          <li>
            <Link to="/asset-allocation">Assets</Link>
          </li>
        </ul>
      </aside>

      <main className="candidate-main">
        <header className="candidate-top">
          <img src={logo} alt="logo" />

          <div className="candidate-user">
            <Link to="/" className="home-icon">
              🏠
            </Link>

            <button className="logout-icon" onClick={logout}>
              ⏻
            </button>

            <span>👤 {currentUser?.name || "Candidate"}</span>
          </div>
        </header>

        <section className="candidate-welcome">
          <h2>Welcome, {currentUser?.name || "Candidate"}</h2>
          <p>Here’s your onboarding progress</p>
        </section>

        <section className="step-tracker">
          {[
            ["Profile", "Completed", "✓"],
            ["Resume", "Completed", "✓"],
            ["Interview", "In Progress", "3"],
            ["Offer Letter", "Pending", "□"],
            ["Documents", "Pending", "□"],
            ["Onboarding", "Pending", "□"],
          ].map((item, index) => (
            <div className="step-box" key={index}>
              <div
                className={`step-icon ${
                  item[1] === "Completed"
                    ? "done"
                    : item[1] === "In Progress"
                    ? "progress"
                    : ""
                }`}
              >
                {item[2]}
              </div>

              <h4>{item[0]}</h4>
              <p>{item[1]}</p>
            </div>
          ))}
        </section>

        <section className="candidate-cards">
          <div className="candidate-card">
            <h3>Application Status</h3>

            <h4>{currentUser?.position || "PHP Developer"}</h4>

            <p>Applied on {currentUser?.appliedOn || "12 May 2024"}</p>

            <div className="candidate-actions">
              <Link to="/interview-tracker">Interview Scheduled</Link>
              <Link to="/resume-upload">Upload Resume</Link>
            </div>
          </div>

          <div className="candidate-card">
            <h3>Next Steps</h3>

            <ul className="next-list">
              <li>
                Attend Technical Interview <span>Scheduled</span>
              </li>

              <li>
                Submit Documents <span>Pending</span>
              </li>

              <li>
                Accept Offer Letter <span>Pending</span>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CandidateDashboard;