import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      .whatsapp-bounce {
        animation: bounce 0.6s ease-in-out 7s infinite;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Logo & About */}
        <div style={styles.column}>
          <h4 style={styles.heading}>LEO DAVE TIPS</h4>
          <p style={styles.text}>
            Data-driven football predictions and tips. Bet smart, win big.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Quick Links</h4>
          <ul style={styles.list}>
            <li><Link to="/" style={styles.link}>Home</Link></li>
            <li><Link to="/tips" style={styles.link}>Tips Today</Link></li>
            <li><Link to="/vip" style={styles.link}>VIP Access</Link></li>
            <li><Link to="/contact" style={styles.link}>Contact</Link></li>
          </ul>
        </div>

        {/* More Links */}
        <div style={styles.column}>
          <h4 style={styles.heading}>More</h4>
          <ul style={styles.list}>
            <li><Link to="/archive-vip" style={styles.link}>VIP Archive</Link></li>
            <li><Link to="/archive-fixed" style={styles.link}>Fixed Matches</Link></li>
            <li><Link to="/about" style={styles.link}>About Us</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Follow Us</h4>
          <div style={styles.social}>
            <a href="#" style={styles.socialIcon}><FaFacebookF /></a>
            <a href="#" style={styles.socialIcon}><FaTwitter /></a>
            <a href="#" style={styles.socialIcon}><FaInstagram /></a>
            <a href="#" style={styles.socialIcon}><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={styles.divider} />

      {/* Bottom */}
      <div style={styles.bottom}>
        <small style={styles.copyright}>© 2026 LEO DAVE TIPS. All rights reserved.</small>
        <small style={{ color: "#999" }}>Powered by React & Data Analytics</small>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/2349164318106"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-bounce"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 32,
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          zIndex: 1000,
          textDecoration: "none",
          transition: "transform 0.3s",
        }}
        onMouseEnter={(e) => e.target.style.transform = "scale(1.1)"}
        onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
      >
        <FaWhatsapp />
      </a>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#171717",
    color: "#e6e6e6",
    padding: "40px 20px 20px",
    fontFamily: "Inter, sans-serif",
    borderTop: "1px solid #3b3b3b",
    marginTop: "auto",
  },
  container: {
    maxWidth: 1200,
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 24,
    marginBottom: 24,
  },
  column: {
    display: "flex",
    flexDirection: "column",
  },
  heading: {
    color: "#fff",
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  text: {
    fontSize: 13,
    color: "#cfcfcf",
    lineHeight: 1.6,
    margin: 0,
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  link: {
    color: "#cfcfcf",
    textDecoration: "none",
    fontSize: 13,
    transition: "color 0.3s",
  },
  social: {
    display: "flex",
    gap: 12,
    marginTop: 8,
  },
  socialIcon: {
    width: 40,
    height: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#232323",
    borderRadius: 6,
    color: "#ff2e2e",
    cursor: "pointer",
    transition: "background 0.3s",
    textDecoration: "none",
  },
  divider: {
    height: 1,
    background: "rgba(255,46,46,0.1)",
    margin: "24px 0",
  },
  bottom: {
    maxWidth: 1200,
    margin: "0 auto",
    textAlign: "center",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
  },
  copyright: {
    color: "#999",
    fontSize: 12,
  },
};
