import React, { useState } from 'react';

const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("[contact] Submitting form data:", formData);

    try {
      const response = await fetch(
        "http://localhost:8000/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed");
      }

      const result = await response.json();
      console.log("[contact] Response from backend:", result);

      setStatus(result.message);

      setFormData({
        name: "",
        email: "",
        message: ""
      });

    } catch (err) {
      console.error("[contact] Submission failed:", err);
      setStatus("Something went wrong.");

    }
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="page-container" style={{ maxWidth: '700px' }}>
      <header className="page-header animate-fade-in">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you</p>
      </header>

      <main className="content-prose animate-slide-up">
        {status && (
          <div className="success-msg-auth" style={{ marginBottom: '1.5rem', justifyContent: 'center' }}>
            <span>{status}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-group text-left" style={{ marginTop: '0' }}>
          <div className="input-group-styled">
            <label className="input-label-tag">YOUR NAME</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field-auth"
              placeholder="John Doe"
              required
            />
          </div>

          <div className="input-group-styled">
            <label className="input-label-tag">EMAIL ADDRESS</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input-field-auth"
              placeholder="name@example.com"
              required
            />
          </div>

          <div className="input-group-styled">
            <label className="input-label-tag">MESSAGE</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="input-field-auth"
              rows={5}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
            <span>Send Message</span>
          </button>
        </form>

        <div className="content-prose" style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '0.85rem' }}>
            For business inquiries or advertising requests regarding Google Ads placements: <br />
            <a href="mailto:ads@qshort.ly">ads@qshort.ly</a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Contact;
