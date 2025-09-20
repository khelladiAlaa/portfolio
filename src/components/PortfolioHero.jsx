import React from "react";
import "../components/PortfolioHero.css";
import profileImg from "../assets/CV-img.jpg";
import linkedinIcon from "../assets/linkedinIcon.png";
import instaIcon from "../assets/instaIcon.png";
import githubIcon from "../assets/githubIcon.png";

const Hero = () => {
  return (
    <section className="portfolio-hero zoom-fade-in" id="home">
      <div className="portfolio-hero-content">
        <h4>Hello, It’s Me <span>Alaa Khelladi</span></h4>
        <h1>
          I am a <span className="highlight">frontend developer</span> <br />
          and a <span className="highlight">UI/UX designer</span>
        </h1>
        <p>
          Designing <span className="highlight">with vision,</span> developing <span className="highlight">with precision.</span>
        </p>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/khelladi-ala%C3%A2-78b537277/" target="_blank"><img src={linkedinIcon} alt="LinkedIn" /></a>
          <a href="https://www.instagram.com/khelladii_alaa/" target="_blank"><img src={instaIcon} alt="Instagram" /></a>
          <a href="https://github.com/khelladiAlaa" target="_blank"><img src={githubIcon} alt="GitHub" /></a>
        </div>
      </div>

      <div className="hero-image">
        <img src={profileImg} alt="Alaa Khelladi" className="profileImg" />
        <a
          href="/Alaa's CV ENG-ver.pdf"
          className="cta-button"
          target="_blank"
          rel="noopener noreferrer"
        >
          My CV
        </a>
      </div>
    </section>
  );
};

export default Hero;
