import { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef();
  const HEADER_HEIGHT = 140;
  const DRAWER_HEIGHT = 400;

  // Close when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (open && drawerRef.current && !drawerRef.current.contains(e.target))
        setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const linkStyle = ({ isActive }) => ({
    padding: "15px 0",
    display: "block",
    textDecoration: "none",
    color: isActive ? "#ff2e2e" : "white",
    borderBottom: "1px solid #444",
    transition: "0.3s",
  });

  return (
    <>
      {/* Header (hamburger left, title centered) */}
      <header
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          top: 0,
          height: HEADER_HEIGHT,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2c2c2c",
          padding: "0 16px",
          zIndex: 1100,
          borderBottom: "3px solid #3b3b3b",
        }}
      >
        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          style={{
            position: "absolute",
            left: 16,
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: "1px solid rgba(255,46,46,0.15)",
            borderRadius: 8,
            cursor: "pointer",
            boxShadow: "0 0 0 4px rgba(0,0,0,0.02) inset",
          }}
        >
          <FaBars size={26} color="#ff2e2e" />
        </button>

        <div style={{ textAlign: "center", color: "white" }}>
          <div style={{ fontWeight: 900, letterSpacing: 6, fontSize: "clamp(28px, 5vw, 48px)" }}>LEO DAVE TIPS</div>
          <small style={{ color: "#f1b400", display: "block", marginTop: 8 }}>Bet Smart, Win Big</small>
        </div>
      </header>

      {/* Drawer backdrop */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 1,
          }}
        />
      )}

      <div
        ref={drawerRef}
        style={{
          position: "fixed",
          top: "-4.5em",
          left: open ? 0 : -680,
          width: 280,
          height: "105vh",
          background: "#2c2c2c",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transition: "left 0.4s ease",
          zIndex: 10000,
        }}
      >
        {/* Close Icon */}
        <div style={{ textAlign: "right", marginTop: "8em" }}>
          <FaTimes
            size={22}
            color="#ff2e2e"
            style={{ cursor: "pointer" }}
            onClick={() => setOpen(false)}
          />
        </div>

        {/* Links */}
        <ul style={{ listStyle: "none",  }}>
          <NavLink to="/" style={linkStyle} onClick={() => setOpen(false)}>HOME</NavLink>
          <NavLink to="/tips" style={linkStyle} onClick={() => setOpen(false)}>TIPS TODAY</NavLink>
          <NavLink to="/users" style={linkStyle} onClick={() => setOpen(false)}>USERS</NavLink>
          <NavLink to="/vip" style={linkStyle} onClick={() => setOpen(false)}>VIP ACCESS</NavLink>
          <NavLink to="/contact" style={linkStyle} onClick={() => setOpen(false)}>CONTACT US</NavLink>
          <NavLink to="/archive-fixed" style={linkStyle} onClick={() => setOpen(false)}>ARCHIVE HT/FT FIXED MATCHES</NavLink>
          <NavLink to="/about" style={linkStyle} onClick={() => setOpen(false)}>ABOUT US</NavLink>
        </ul>

        {/* Footer */}
        <div style={{ textAlign: "center", color: "white",}}>
          <div style={{ marginBottom: 10 }}>
          <small>© 2026 All Rights Reserved</small>
            <FaFacebookF style={{ margin: 8, cursor: "pointer" }} />
            <FaTwitter style={{ margin: 8, cursor: "pointer" }} />
            <FaInstagram style={{ margin: 8, cursor: "pointer" }} />
          </div>
        </div>
      </div>

      {/* Animation */}
      <style>
        {`
        @keyframes fadeIn {
          from { opacity:0; transform: translate(40px,-40px); }
          to { opacity:1; transform: translate(0,0); }
        }
        `}
      </style>
    </>
  );
}