import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Medium from "./pages/cases/Medium";
import Hard from "./pages/cases/Hard";
import DomainCases from "./pages/cases/DomainCases";
import CaseDetails from "./pages/cases/CaseDetails";
import CaseViewer from "./pages/CaseViewer";

import UserAnalytics from "./pages/UserAnalytics";
import Precedents from "./pages/Precedents";
import Instructor from "./pages/Instructor";
import LearningPaths from "./pages/LearningPaths";

import Navbar from "./components/Navbar";

import AIHub from "./features/ai/AIHub";
import Forensic from "./features/ai/Forensic";
import Counterfactual from "./features/ai/Counterfactual";
import Summarizer from "./features/ai/Summarizer";
import Timeline from "./features/ai/Timeline";

import LawFlashcards from "./pages/LawFlashcards";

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
        <Route path="/learning-paths" element={<LearningPaths />} />

        {/* LEVELS */}
        <Route path="/cases/medium" element={<Medium />} />
        <Route path="/cases/hard" element={<Hard />} />

        {/* DOMAINS */}
        <Route path="/cases/:domain" element={<DomainCases />} />

        {/* SINGLE CASE */}
        <Route path="/case/:id" element={<CaseDetails />} />
        <Route path="/cases/view/:id" element={<CaseViewer />} />

        {/* ADVANCED ANALYTICS */}
        <Route path="/analytics" element={<UserAnalytics />} />

        {/* LEGAL RESOURCES */}
        <Route path="/precedents" element={<Precedents />} />
        <Route path="/instructor" element={<Instructor />} />

        {/* AI TOOL SUITE */}
        <Route path="/law-flashcards/:category?" element={<LawFlashcards />} />
        <Route path="/ai" element={<AIHub />} />
        <Route path="/ai/forensic" element={<Forensic />} />
        <Route path="/ai/counterfactual" element={<Counterfactual />} />
        <Route path="/ai/summarizer" element={<Summarizer />} />
        <Route path="/ai/timeline" element={<Timeline />} />
      </Routes>
    </Router>
  );
}

export default App;
