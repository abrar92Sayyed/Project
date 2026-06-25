import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import registerImage from "../assets/conragistration.jpg";

function CandidateRegistration() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.position ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password not matching");
      return;
    }

    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];

    const newCandidate = {
      id: "CAN-" + String(candidates.length + 1).padStart(3, "0"),
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      position: formData.position,
      password: formData.password,
      role: "candidate",
      status: "Applied",
      appliedOn: new Date().toLocaleDateString(),
    };

    candidates.push(newCandidate);
    localStorage.setItem("candidates", JSON.stringify(candidates));

    alert("Registration successful. Please login.");
    navigate("/login");
  };

  return (
    <div className="candidate-register-page">
      <div className="candidate-register-wrapper">
        <div className="register-image-box">
          <img src={registerImage} alt="Candidate Registration" />
        </div>

        <div className="candidate-register-card">
          <h2>Create Candidate Account</h2>

          <label>Full Name</label>
          <input name="fullName" placeholder="Enter full name" onChange={handleChange} />

          <label>Email Address</label>
          <input name="email" type="email" placeholder="Enter email address" onChange={handleChange} />

          <label>Phone Number</label>
          <input name="phone" placeholder="Enter phone number" onChange={handleChange} />

          <label>Position Applied</label>
          <input name="position" placeholder="Enter position applied" onChange={handleChange} />

          <label>Password</label>
          <input name="password" type="password" placeholder="Create password" onChange={handleChange} />

          <label>Confirm Password</label>
          <input name="confirmPassword" type="password" placeholder="Confirm password" onChange={handleChange} />

          <div className="terms-row">
            <input type="checkbox" />
            <span>I agree to the Terms & Conditions</span>
          </div>

          <button onClick={handleRegister}>Register</button>

          <p className="auth-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CandidateRegistration;