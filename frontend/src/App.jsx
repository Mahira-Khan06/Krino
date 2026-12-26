import Classroom from "./pages/Classroom";
import Precedents from "./pages/Precedents";
import Recover from "./pages/Recover";
import React, { useEffect } from "react";
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { Library, Workshop } from "./pages/School";
import Brief from "./pages/Brief";
import CaseDetail from "./pages/CaseDetail";
import AIHub from "./features/ai/AIHub";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import LawFlashcards from "./pages/LawFlashcards";
import { useAuth } from "./context/AuthContext";
import "./academy.css";
const Router =
  location.protocol === "file:" ||
  location.hostname === "appassets.androidplatform.net"
    ? HashRouter
    : BrowserRouter;
function Shell() {
  const where = useLocation(),
    { user } = useAuth();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [where.pathname, where.search]);
  function protect(page) {
    return user ? (
      page
    ) : (
      <Navigate replace to="/login" state={{ next: where.pathname }} />
    );
  }
  return (
    <div className={where.pathname === "/" ? "shell ingame" : "shell"}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/classroom" element={protect(<Classroom />)} />
        <Route path="/precedents" element={<Precedents />} />
        <Route path="/library" element={<Library />} />
        <Route path="/learn" element={<Workshop />} />
        <Route path="/recover" element={<Recover />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cases" element={<Brief />} />
        <Route path="/cases/:id" element={protect(<CaseDetail />)} />
        <Route path="/ai" element={<AIHub />} />
        <Route path="/law-flashcards/:category?" element={<LawFlashcards />} />
        <Route path="/dashboard" element={protect(<Dashboard />)} />
        <Route path="/profile" element={protect(<Profile />)} />
        <Route path="/analytics" element={protect(<Analytics />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}
export default function App() {
  return (
    <Router>
      <Shell />
    </Router>
  );
}
