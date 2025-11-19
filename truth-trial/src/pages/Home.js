import React from "react";
import { motion } from "framer-motion";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">

      {/* Overlay scratches / vignette */}
      <div className="vignette"></div>

      {/* Handprint on left side */}
      <motion.img
        src="/assets/handprint.jpeg"
        alt="handprint"
        className="handprint"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 0.25, x: 0 }}
        transition={{ duration: 1.5 }}
      />

      {/* Red detective threads */}
      <div className="threads">
        <motion.div
          className="thread t1"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2 }}
        />
        <motion.div
          className="thread t2"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4 }}
        />
        <motion.div
          className="thread t3"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6 }}
        />
      </div>

      {/* Main content */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <motion.h1
          className="hero-title"
          animate={{ 
            textShadow: [
              "0 0 20px rgba(255,0,0,0.4)",
              "0 0 40px rgba(255,0,0,0.7)",
              "0 0 20px rgba(255,0,0,0.4)"
            ]
          }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          TRUTH TRIAL
        </motion.h1>

        <div className="underline"></div>

        <p className="hero-tagline">
          “Your law classroom just turned into a crime scene.”
        </p>

        <motion.button
          className="start-btn"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.href = "/dashboard"}
        >
          Start Investigation →
        </motion.button>
      </motion.div>

    </div>
  );
}

export default Home;
