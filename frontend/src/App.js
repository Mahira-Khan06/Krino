import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CaseLibrary from "./pages/CaseLibrary";
import CaseDetail from "./pages/CaseDetail";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Analytics from "./pages/Analytics";

function ComingSoon({ label }) {
  return (
    <div style={{ padding: "160px 40px 100px", textAlign: "center", color: "#f5f5f5" }}>
      <h2>{label}</h2>
      <p style={{ color: "#999" }}>This page is being rebuilt — coming in the next part.</p>
    </div>
  );
}

function NotFound() {

  return (
    <div style={{ padding: "160px 40px 100px", textAlign: "center", color: "#f5f5f5" }}>
      <h2>404 — Page not found</h2>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/cases" element={<CaseLibrary />} />
        <Route path="/cases/:id" element={<CaseDetail />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Placeholders until part 3 lands */}
        <Route path="/precedents" element={<ComingSoon label="Precedents" />} />
        <Route path="/law-flashcards" element={<ComingSoon label="Flashcards" />} />
        <Route path="/ai" element={<ComingSoon label="AI Hub" />} />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
