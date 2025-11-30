import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Easy from "./pages/cases/Easy";
import Medium from "./pages/cases/Medium";
import Hard from "./pages/cases/Hard";

import DomainCases from "./pages/cases/DomainCases";
import CaseDetails from "./pages/cases/CaseDetails";

import UserAnalytics from "./pages/UserAnalytics";
import Navbar from "./components/Navbar";

import Precedents from "./pages/Precedents";
import Instructor from "./pages/Instructor";

import LearningPaths from "./pages/LearningPaths";  // <-- NEW

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>

        {/* MAIN PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* LEARNING PATHS */}
        <Route path="/learning-paths" element={<LearningPaths />} />

        {/* CATEGORY PAGES */}
        <Route path="/cases/easy" element={<Easy />} />
        <Route path="/cases/medium" element={<Medium />} />
        <Route path="/cases/hard" element={<Hard />} />

        {/* INDIVIDUAL CASE PAGE */}
        <Route path="/case/:id" element={<CaseDetails />} />

        {/* DOMAIN CASE LIST */}
        <Route path="/cases/:domain" element={<DomainCases />} />

        {/* ANALYTICS */}
        <Route path="/analytics" element={<UserAnalytics />} />

        {/* PRECEDENTS + INSTRUCTOR */}
        <Route path="/precedents" element={<Precedents />} />
        <Route path="/instructor" element={<Instructor />} />

      </Routes>
    </Router>
  );
}

export default App;
