import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import CandidateRegistration from "./pages/CandidateRegistration";
import LoginPage from "./pages/LoginPage";

import CandidateDashboard from "./pages/CandidateDashboard";
import MyProfile from "./pages/MyProfile";
import ResumeUpload from "./pages/ResumeUpload";
import InterviewTracker from "./pages/InterviewTracker";
import OfferLetter from "./pages/OfferLetter";
import NDAAcceptance from "./pages/NDAAcceptance";
import DocumentVerification from "./pages/DocumentVerification";
import OnboardingChecklist from "./pages/OnboardingChecklist";
import TrainingAssignment from "./pages/TrainingAssignment";
import AssetAllocation from "./pages/AssetAllocation";
import ApplicationTracking from "./pages/ApplicationTracking";

import AdminDashboard from "./pages/AdminDashboard";
import CandidatesList from "./pages/CandidatesList";
import AdminUsers from "./pages/AdminUsers";
import AddCandidate from "./pages/AddCandidate";
import RolesPermissions from "./pages/RolesPermissions";

function App() {
  const userRole = localStorage.getItem("userRole");

  useEffect(() => {
    const admins = JSON.parse(localStorage.getItem("admins"));

    if (!admins) {
      localStorage.setItem(
        "admins",
        JSON.stringify([
          {
            id: "ADM-001",
            name: "Super Admin",
            email: "admin@moriah.com",
            password: "admin123",
            role: "admin",
          },
        ])
      );
    }
  }, []);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<CandidateRegistration />} />
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/candidate-dashboard"
        element={
          userRole === "candidate" ? <CandidateDashboard /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/my-profile"
        element={
          userRole === "candidate" ? <MyProfile /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/resume-upload"
        element={
          userRole === "candidate" ? <ResumeUpload /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/interview-tracker"
        element={
          userRole === "candidate" ? <InterviewTracker /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/offer-letter"
        element={
          userRole === "candidate" ? <OfferLetter /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/nda-acceptance"
        element={
          userRole === "candidate" ? <NDAAcceptance /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/document-verification"
        element={
          userRole === "candidate" ? <DocumentVerification /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/onboarding-checklist"
        element={
          userRole === "candidate" ? <OnboardingChecklist /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/training-assignment"
        element={
          userRole === "candidate" ? <TrainingAssignment /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/asset-allocation"
        element={
          userRole === "candidate" ? <AssetAllocation /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/application-tracking"
        element={
          userRole === "candidate" ? <ApplicationTracking /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/admin-dashboard"
        element={
          userRole === "admin" ? <AdminDashboard /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/candidates"
        element={
          userRole === "admin" ? <CandidatesList /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/admin-users"
        element={
          userRole === "admin" ? <AdminUsers /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/add-candidate"
        element={
          userRole === "admin" ? <AddCandidate /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/roles-permissions"
        element={
          userRole === "admin" ? <RolesPermissions /> : <Navigate to="/login" />
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;