import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) {
      setStatus({ ok: false, text: "Please enter your name, a valid email address, and a message." });
      return;
    }

    const existing = JSON.parse(localStorage.getItem("gita-contact-messages") || "[]");
    localStorage.setItem(
      "gita-contact-messages",
      JSON.stringify([
        ...existing,
        {
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || "General Inquiry",
          message: message.trim(),
          sentAt: new Date().toISOString(),
        },
      ])
    );

    setStatus({
      ok: true,
      text: `Thank you, ${name.trim()}! Your message has been saved inside the app.`,
    });
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: 'url("/images/MB0009_Entering-Dwaraka_WebHR-1.jpg")', minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Contact Us</h1>
          <p className="gita-hero-subtitle">We&rsquo;d love to hear your thoughts, feedback, or questions</p>
        </div>
      </div>

      <div className="gita-container my-5">
        <div className="gita-contact-grid">
          <div className="gita-info-card p-4 p-md-5">
            <h2 className="gita-info-card__title mb-2">Send a Message</h2>
            <p className="gita-info-card__text mb-4">
              Have a suggestion for a verse, language improvement, or feature? Share it below.
            </p>

            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <div>
                <label className="gita-field-label" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="gita-subscribe-input ps-3"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="gita-field-label" htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  className="gita-subscribe-input ps-3"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="gita-field-label" htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  className="gita-subscribe-input ps-3"
                  placeholder="Feedback, translation issue, suggestion..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div>
                <label className="gita-field-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  className="gita-textarea"
                  placeholder="Write your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="gita-subscribe-band__btn w-100">
                Send Message
              </button>

              {status && (
                <p className={status.ok ? "gita-subscribe-status--ok" : "gita-subscribe-status--err"}>
                  {status.text}
                </p>
              )}
            </form>
          </div>

          <div className="d-flex flex-column gap-3">
            <div className="gita-info-card">
              <h3 className="gita-info-card__title">Community &amp; Support</h3>
              <p className="gita-info-card__text mb-2">
                Email: <strong style={{ color: "var(--gita-primary)" }}>contact@vedvyasfoundation.org</strong>
              </p>
              <p className="gita-info-card__text mb-0">
                All forms and navigation stay completely inside this web app for a seamless study experience.
              </p>
            </div>

            <div className="gita-info-card">
              <h3 className="gita-info-card__title">Quick Destinations</h3>
              <div className="d-flex flex-column gap-2 mt-2">
                <Link to="/chapters" className="gita-footer__link">&rarr; Browse all 18 Chapters</Link>
                <Link to="/GitaAi" className="gita-footer__link">&rarr; Ask Gita AI (GitaGPT)</Link>
                <Link to="/Quotes" className="gita-footer__link">&rarr; Read Bhagavad Gita Quotes</Link>
                <Link to="/Donate" className="gita-footer__link">&rarr; Support &amp; Donate</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
