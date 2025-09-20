import React, { useState } from "react";
import "../components/PortfolioContact.css";

export default function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);

    const response = await fetch("https://formspree.io/f/xpwrnknr", {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: formData,
    });

    if (response.ok) {
      setSuccess(true);
      e.target.reset();
    }

    setLoading(false);
  };

  return (
    <div className="form-wrapper zoom-fade-in" id="contact">
      <h2 className="form-title">
        Contact <span>Me</span> !
      </h2>

      {success && (
        <div className="success-msg">
          ✅ Thank you! Your message has been sent.
        </div>
      )}

      <form onSubmit={handleSubmit} className="contactform">
        <div className="form-left">
          <label>Your name</label>
          <input type="text" name="name" placeholder="Your name" required />

          <label>Email</label>
          <input type="email" name="email" placeholder="Your email" required />

          <label>Subject</label>
          <input type="text" name="subject" placeholder="Subject" />
        </div>

        <div className="form-right">
          <label>Message</label>
          <textarea
            name="message"
            placeholder="Type your message..."
            required
          ></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
