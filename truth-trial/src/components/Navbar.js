import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <Link to="/" style={styles.logo}>TruthTrail</Link>
      </div>

      <div style={styles.right}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/profile" style={styles.link}>Profile</Link>
        <Link to="/login" style={styles.link}>Login / Signup</Link>
        
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    width: "100%",
    padding: "15px 25px",
    backgroundColor: "#000", 
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  left: {
    display: "flex",
    alignItems: "center"
  },
  right: {
    display: "flex",
    gap: "25px"
  },
  logo: {
    textDecoration: "none",
    color: "white",
    fontSize: "22px",
    fontWeight: "bold"
  },
  link: {
    textDecoration: "none",
    color: "white",
    fontSize: "16px"
  }
};

export default Navbar;
