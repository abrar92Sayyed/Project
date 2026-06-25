import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { FaLaravel, FaBootstrap, FaFilePdf } from "react-icons/fa";
import { SiMysql, SiJquery } from "react-icons/si";

function AdminDashboard() {
  const cards = [
    ["Total Candidates", "245", "+12%"],
    ["New Applications", "38", "+8%"],
    ["Interviews Scheduled", "21", "+10%"],
    ["Selected Candidates", "15", "+5%"],
    ["Offer Letters Sent", "12", "+10%"],
    ["NDA Pending", "7", "This Month"],
    ["Documents Pending", "26", "This Month"],
    ["Onboarding In Progress", "18", "This Month"],
    ["Completed Onboarding", "9", "This Month"],
    ["Assets Assigned", "14", "This Month"],
  ];

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("currentUser");
    window.location.href = "/";
  };

  return (
    <div className="admin-page">
      <header className="admin-topbar">
        <div className="brand-box">
          <img src={logo} alt="Moriah Tech Labs" />
        </div>

        <div className="title-box">
          <h1>EMPLOYEE ONBOARDING SYSTEM</h1>
          <p>Custom Laravel Application</p>
        </div>

        <div className="tech-box">
          <div><FaLaravel /><span>Laravel</span></div>
          <div><SiMysql /><span>MySQL</span></div>
          <div><FaBootstrap /><span>Bootstrap</span></div>
          <div><SiJquery /><span>jQuery</span></div>
          <div><FaFilePdf /><span>PDF</span></div>
        </div>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <img src={logo} alt="logo" className="sidebar-logo" />

          <ul>
            <li className="active">
              <Link to="/admin-dashboard" className="menu-link">Dashboard</Link>
            </li>
            <li>
              <Link to="/candidates" className="menu-link">Candidates</Link>
            </li>
            <li>Interviews</li>
            <li>Offer Letters</li>
            <li>NDA</li>
            <li>Documents</li>
            <li>Onboarding</li>
            <li>Training</li>
            <li>Assets</li>
            <li>Reports</li>
            <li>
              <Link to="/add-candidate" className="menu-link">Add Candidate</Link>
            </li>

            <li>
              <Link to="/admin-users" className="menu-link">Admin Users</Link>
            </li>

            <li>
              <Link to="/roles-permissions" className="menu-link">Roles & Permissions</Link>
            </li>
            <li>
              <Link to="/admin-users" className="menu-link">Admin Users</Link>
            </li>
            <li>Settings</li>
          </ul>
        </aside>

        <main className="admin-content">
          <section className="welcome-box">
            <div>
              <h2>Welcome, Admin !</h2>
              <p>Here’s what’s happening today.</p>
            </div>

            <div className="top-icons">
              <Link to="/" className="home-icon">🏠</Link>
              <button className="logout-icon" onClick={logout}>⏻</button>
            </div>
          </section>

          <section className="stats-grid">
            {cards.map((card, index) => (
              <div className="stat-card" key={index}>
                <h4>{card[0]}</h4>
                <h2>{card[1]}</h2>
                <p>{card[2]}</p>
              </div>
            ))}
          </section>

          <section className="analytics-grid">
            <div className="analytics-card">
              <h3>Onboarding Pipeline</h3>
              <div className="pipeline">
                <div className="stage s1">Applied (245)</div>
                <div className="stage s2">Shortlisted (67)</div>
                <div className="stage s3">Interview (21)</div>
                <div className="stage s4">Offered (12)</div>
                <div className="stage s5">Onboarded (9)</div>
              </div>
            </div>

            <div className="analytics-card">
              <h3>Candidates by Source</h3>
              <div className="pie-chart"></div>

              <div className="source-row"><span>🔵 Website</span><b>45%</b></div>
              <div className="source-row"><span>🔷 LinkedIn</span><b>25%</b></div>
              <div className="source-row"><span>🟦 Naukri</span><b>15%</b></div>
              <div className="source-row"><span>🟡 Referral</span><b>10%</b></div>
              <div className="source-row"><span>🟠 Others</span><b>5%</b></div>
            </div>

            <div className="analytics-card">
              <h3>Recent Activities</h3>
              <ul className="activity-list">
                <li>Rahul Verma accepted the offer letter <span>2 hours ago</span></li>
                <li>NDA accepted by Priya Sharma <span>5 hours ago</span></li>
                <li>Documents uploaded by Arjun Patel <span>1 day ago</span></li>
                <li>Laptop assigned to Neha Gupta <span>1 day ago</span></li>
                <li>Training Orientation assigned <span>2 days ago</span></li>
              </ul>
            </div>
          </section>
        </main>
      </div>

      <footer className="admin-footer">
        <img src={logo} alt="logo" />
        <span>🔒 Secure</span>
        <span>👥 Role Based Access</span>
        <span>📊 Real-time Tracking</span>
        <span>✉️ Email Notifications</span>
        <span>📈 Reports & Analytics</span>
        <span>💻 Fully Responsive</span>
      </footer>
    </div>
  );
}

export default AdminDashboard;