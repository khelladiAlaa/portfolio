import React from "react";
import "./PortfolioAbout.css";
import { motion } from "framer-motion";
import profileImg from "../assets/CV-img.jpg";

export default function PortfolioAbout() {
  return (
    <motion.section
      className="about-section"
      id="about"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="about-container">
        <img src={profileImg} alt="Khelladi Alaa" className="about-avatar" />

        <div className="about-text">
          <h2>Hi! I’m Khelladi Alaa</h2>
          <p>
            I'm a <span className="highlight">Frontend Developer & Designer</span> with a passion
            for intuitive and elegant digital experiences.
          </p>
          <p>
            As a <strong>Computer Science student at ESI SBA</strong>, I love transforming
            ideas into functional, user-friendly interfaces.
          </p>
          <p>
            Always curious and driven, I push myself to keep learning and building cool stuff.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
