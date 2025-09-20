// PortfolioServices.jsx
import React from "react";
import "./PortfolioServices.css";

const services = [
  {
    title: "Web Development",
    description:
      "We build responsive, high-performance websites with clean, maintainable, and scalable code using React.js, JavaScript, HTML, and CSS.",
  },
  {
    title: "UI/UX Design",
    description:
      "We design modern, user-friendly interfaces that enhance user experiences, with a focus on wireframing, prototyping, and mobile-first design.",
  },
  {
    title: "Custom Web Solutions",
    description:
      "From personal portfolios to business websites, we create custom, interactive, and dynamic web solutions tailored to your needs.",
  },
];

const PortfolioServices = () => {
  return (
    <section className="services-section zoom-fade-in" id="services">
      {/* Section Heading */}
      <div className="services-header">
        <h2>
          <span className="highlight">Our</span> Services
        </h2>
        <p>Let’s build something amazing together!</p>
      </div>

      {/* Services Cards */}
      <div className="services-container">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PortfolioServices;
