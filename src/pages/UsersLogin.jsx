import { useState, useEffect } from "react";
import { useAuth } from "../auth";
import { useNavigate } from "react-router-dom";
import AdminPanel from "./AdminPanel";
import Dashboard from "./Dashboard";
import { FaUser, FaLock } from "react-icons/fa";

const ADMIN_ACCOUNT = { username: "leo", password: "12345" };

export default function UsersLogin() {
  const { isAuth, isAdmin, setIsAuth, setIsAdmin, setUsername } = useAuth();
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [signupUsername, setSignupUsername] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Redirect to dashboard if already signed in (and not admin)
  useEffect(() => {
    if (isAuth && !isAdmin) {
      navigate("/dashboard");
    }
  }, [isAuth, isAdmin, navigate]);

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (!signupUsername.trim() || !signupPassword.trim()) {
      setError("Please fill all fields");
      return;
    }

    if (signupPassword !== signupConfirm) {
      setError("Passwords do not match");
      return;
    }

    if (signupPassword.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    // Check if username already exists
    const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
    if (allUsers.find(u => u.username === signupUsername)) {
      setError("Username already taken");
      return;
    }

    // Save new user with createdAt timestamp
    allUsers.push({ username: signupUsername, password: signupPassword, createdAt: new Date().toISOString() });
    localStorage.setItem("allUsers", JSON.stringify(allUsers));

    // Set auth state
    setIsAuth(true);
    setIsAdmin(false);
    setUsername(signupUsername);
    setSignupUsername("");
    setSignupPassword("");
    setSignupConfirm("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!loginUsername.trim() || !loginPassword.trim()) {
      setError("Please enter username and password");
      return;
    }

    if (loginUsername === ADMIN_ACCOUNT.username && loginPassword === ADMIN_ACCOUNT.password) {
      // Admin login
      setIsAuth(true);
      setIsAdmin(true);
      setUsername("leo");
      setLoginUsername("");
      setLoginPassword("");
    } else {
      // Normal user login - check if user exists (simulate by checking localStorage)
      const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
      const userExists = allUsers.find(u => u.username === loginUsername && u.password === loginPassword);

      if (userExists) {
        setIsAuth(true);
        setIsAdmin(false);
        setUsername(loginUsername);
        setLoginUsername("");
        setLoginPassword("");
      } else {
        setError("Invalid credentials");
      }
    }
  };

  const handleLogout = () => {
    setIsAuth(false);
    setIsAdmin(false);
    setUsername("");
    setShowLoginForm(false);
    setSignupUsername("");
    setSignupPassword("");
    setSignupConfirm("");
    setLoginUsername("");
    setLoginPassword("");
  };

  // If authenticated and admin, show admin panel
  if (isAuth && isAdmin) {
    return (
      <div>
        <div style={{ paddingTop: "11em", textAlign: "center", background: "#232323", borderBottom: "2px solid #ff5347", marginBottom: 20 }}>
          <h1 style={{ margin: 0, color: "#fff" }}>Welcome Admin! 🎯</h1>
          <p style={{ color: "#f1b400", marginTop: "2em" }}>Manage your sports prediction empire</p>
        <AdminPanel />
          <button
            onClick={handleLogout}
            style={{ marginTop: 16, padding: "10px 20px", background: "#ff2e2e", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontWeight: 600 }}
          >
            Logout
          </button>
        </div>
        
      </div>
    );
  }

  // If authenticated as normal user, show dashboard
  if (isAuth && !isAdmin) {
    return <Dashboard onLogout={handleLogout} />;
  }

  // If not authenticated
  return (
    <div style={{
      minHeight: "100vh",
      background: "#171717",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Inter, sans-serif",
      color: "#e6e6e6",
      padding: 20,
      paddingTop: "clamp(20px, 5vw, 2em)"
    }}>
      {!showLoginForm ? (
        // SIGNUP FORM
        <form
          onSubmit={handleSignup}
          style={{
            background: "#232323",
            padding: 30,
            borderRadius: 8,
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
            width: "100%",
            maxWidth: 450
          }}
        >
          <h2 style={{ marginBottom: 8, textAlign: "center", fontSize: 28 }}>Sign Up</h2>
          <p style={{ textAlign: "center", color: "#999", marginBottom: 24 }}>Create your account to get started</p>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: "#ccc" }}>Username</label>
            <div style={{ display: "flex", alignItems: "center", background: "#1f1f1f", borderRadius: 4, border: "1px solid #444", paddingLeft: 12 }}>
              <FaUser size={16} color="#999" />
              <input
                type="text"
                placeholder="Choose a username"
                value={signupUsername}
                onChange={(e) => setSignupUsername(e.target.value)}
                style={{ flex: 1, padding: 10, background: "transparent", border: "none", color: "#fff", outline: "none" }}
              />
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: "#ccc" }}>Password</label>
            <div style={{ display: "flex", alignItems: "center", background: "#1f1f1f", borderRadius: 4, border: "1px solid #444", paddingLeft: 12 }}>
              <FaLock size={16} color="#999" />
              <input
                type="password"
                placeholder="Create a password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                style={{ flex: 1, padding: 10, background: "transparent", border: "none", color: "#fff", outline: "none" }}
              />
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: "#ccc" }}>Confirm Password</label>
            <div style={{ display: "flex", alignItems: "center", background: "#1f1f1f", borderRadius: 4, border: "1px solid #444", paddingLeft: 12 }}>
              <FaLock size={16} color="#999" />
              <input
                type="password"
                placeholder="Confirm password"
                value={signupConfirm}
                onChange={(e) => setSignupConfirm(e.target.value)}
                style={{ flex: 1, padding: 10, background: "transparent", border: "none", color: "#fff", outline: "none" }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{ width: "100%", padding: 12, background: "#ff5347", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: 16, marginBottom: 16 }}
          >
            Sign Up
          </button>

          {error && <p style={{ color: "#ff2e2e", marginTop: 12, textAlign: "center", fontSize: 14 }}>{error}</p>}

          <div style={{ textAlign: "center", marginTop: 20, paddingTop: 20, borderTop: "1px solid #3b3b3b" }}>
            <small style={{ color: "#999" }}>Have an account? </small>
            <button
              type="button"
              onClick={() => {
                setShowLoginForm(true);
                setError("");
              }}
              style={{ background: "none", border: "none", color: "#ff5347", cursor: "pointer", fontWeight: 600, fontSize: 14 }}
            >
              Login
            </button>
          </div>
        </form>
      ) : (
        // LOGIN FORM
        <form
          onSubmit={handleLogin}
          style={{
            background: "#232323",
            padding: 30,
            borderRadius: 8,
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
            width: "100%",
            maxWidth: 450
          }}
        >
          <h2 style={{ marginBottom: 8, textAlign: "center", fontSize: 28 }}>Login</h2>
          <p style={{ textAlign: "center", color: "#999", marginBottom: 24 }}>Access your account or admin panel</p>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: "#ccc" }}>Username</label>
            <div style={{ display: "flex", alignItems: "center", background: "#1f1f1f", borderRadius: 4, border: "1px solid #444", paddingLeft: 12 }}>
              <FaUser size={16} color="#999" />
              <input
                type="text"
                placeholder="Enter username"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                style={{ flex: 1, padding: 10, background: "transparent", border: "none", color: "#fff", outline: "none" }}
              />
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: "#ccc" }}>Password</label>
            <div style={{ display: "flex", alignItems: "center", background: "#1f1f1f", borderRadius: 4, border: "1px solid #444", paddingLeft: 12 }}>
              <FaLock size={16} color="#999" />
              <input
                type="password"
                placeholder="Enter password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                style={{ flex: 1, padding: 10, background: "transparent", border: "none", color: "#fff", outline: "none" }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{ width: "100%", padding: 12, background: "#ff5347", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: 16, marginBottom: 16 }}
          >
            Login
          </button>

          {error && <p style={{ color: "#ff2e2e", marginTop: 12, textAlign: "center", fontSize: 14 }}>{error}</p>}

          <div style={{ textAlign: "center", marginTop: 20, paddingTop: 20, borderTop: "1px solid #3b3b3b" }}>
            <small style={{ color: "#999" }}>Don't have an account? </small>
            <button
              type="button"
              onClick={() => {
                setShowLoginForm(false);
                setError("");
              }}
              style={{ background: "none", border: "none", color: "#ff5347", cursor: "pointer", fontWeight: 600, fontSize: 14 }}
            >
              Sign Up
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
