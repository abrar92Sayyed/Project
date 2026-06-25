import { Link } from "react-router-dom";

function LoginPage() {
  const handleLogin = () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const admins = JSON.parse(localStorage.getItem("admins")) || [];

    const admin = admins.find(
      (a) => a.email === email && a.password === password
    );

    if (admin) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", "admin");
      localStorage.setItem("currentUser", JSON.stringify(admin));
      window.location.href = "/admin-dashboard";
      return;
    }

    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];

    const candidate = candidates.find(
      (c) => c.email === email && c.password === password
    );

    if (candidate) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", "candidate");
      localStorage.setItem("currentUser", JSON.stringify(candidate));
      window.location.href = "/candidate-dashboard";
      return;
    }

    alert("Invalid email or password");
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Login</h2>

        <input id="email" type="email" placeholder="Email Address" />
        <input id="password" type="password" placeholder="Password" />

        <button onClick={handleLogin}>Login</button>

        <p className="auth-link">
          Candidate? <Link to="/register">Register here</Link>
        </p>

        <p className="demo-login">
          Default Admin: admin@moriah.com / admin123
        </p>
      </div>
    </div>
  );
}

export default LoginPage;