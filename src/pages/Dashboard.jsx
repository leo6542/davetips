import { useState, useEffect } from "react";
import { useAuth } from "../auth";
import { useNavigate } from "react-router-dom";
import { FaStar, FaHeart, FaLock, FaBolt } from "react-icons/fa";

const Marquee = ({ text }) => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes marquee {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }
      .marquee-text {
        animation: marquee 15s linear infinite;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{ background: "linear-gradient(90deg, #ff5347, #ff2e2e)", color: "#fff", padding: "12px", overflow: "hidden", borderRadius: 6, marginBottom: 20 }}>
      <div className="marquee-text" style={{ whiteSpace: "nowrap", fontWeight: 600, fontSize: 14 }}>
        🎁 {text}
      </div>
    </div>
  );
};

export default function Dashboard({ onLogout }) {
  const { username, isAuth, setIsAuth, setIsAdmin, setUsername } = useAuth();
  const navigate = useNavigate();
  const [likedTips] = useState(() => {
    const saved = localStorage.getItem(`liked_${username}`);
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isNewMember] = useState(() => {
    const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
    const user = allUsers.find(u => u.username === username);
    if (user && user.createdAt) {
      const createdDate = new Date(user.createdAt);
      const oneMonthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      return createdDate > oneMonthAgo;
    }
    return false;
  });

  useEffect(() => {
    if (!isAuth) {
      navigate("/users");
    }
  }, [isAuth, navigate]);

  const handleLogout = () => {
    setIsAuth(false);
    setIsAdmin(false);
    setUsername("");
    if (onLogout) onLogout();
  };

  return (
    <div style={{...styles.container,  paddingTop: "8.5em"}}>
    <div style={styles.container} fontSize="5em">
      {/* Marquee for new members */}
      {isNewMember && <Marquee text="Limited-time bonus: Unlock exclusive predictions now at 50% off!" />}

      {/* Profile Header */}
      <div style={styles.profileHeader}>
        <div style={styles.profileInfo}>
          <div style={styles.avatar}>{username?.charAt(0).toUpperCase()}</div>
          <div>
            <h1 style={styles.username}>{username}</h1>
            <p style={styles.memberSince}>Member since today</p>
          </div>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>

      {/* Stats */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <FaStar size={24} color="#f1b400" />
          <div>
            <h3 style={styles.statLabel}>Liked Tips</h3>
            <p style={styles.statValue}>{likedTips.length}</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <FaHeart size={24} color="#ff2e2e" />
          <div>
            <h3 style={styles.statLabel}>Favorites</h3>
            <p style={styles.statValue}>0</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <FaLock size={24} color="#ff5347" />
          <div>
            <h3 style={styles.statLabel}>VIP Status</h3>
            <p style={styles.statValue}>Free</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <FaBolt size={24} color="#4CAF50" />
          <div>
            <h3 style={styles.statLabel}>Accuracy</h3>
            <p style={styles.statValue}>N/A</p>
          </div>
        </div>
      </div>

      {/* Liked Tips Section */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Your Liked Tips</h2>
        {likedTips.length > 0 ? (
          <div style={styles.tipsGrid}>
            {likedTips.map((tip, i) => (
              <div key={i} style={styles.tipCard}>
                <div style={styles.tipHeader}>
                  <span style={styles.tipMatch}>{tip.homeTeam} vs {tip.awayTeam}</span>
                  <span style={{...styles.tipBadge, background: tip.tipType === "vip" ? "#ff5347" : "#4CAF50"}}>
                    {tip.tipType?.toUpperCase()}
                  </span>
                </div>
                <p style={styles.tipText}><strong>Tip:</strong> {tip.tip}</p>
                <p style={styles.tipText}><strong>Odds:</strong> {tip.odds || "N/A"}</p>
                <small style={styles.tipDate}>{tip.startTime}</small>
              </div>
            ))}
          </div>
        ) : (
          <p style={styles.emptyState}>No liked tips yet. Start exploring and like some predictions!</p>
        )}
      </div>

      {/* Account Info */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Account Information</h2>
        <div style={styles.infoBox}>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Username:</span>
            <span style={styles.infoValue}>{username}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Account Type:</span>
            <span style={styles.infoValue}>Regular User</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Status:</span>
            <span style={{...styles.infoValue, color: "#4CAF50"}}>Active</span>
          </div>
        </div>
      </div>

      {/* Tips Recommendation */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recommended</h2>
        <div style={styles.recommendedBox}>
          <FaBolt size={32} color="#f1b400" />
          <h3 style={styles.recommendedTitle}>Upgrade to VIP</h3>
          <p style={styles.recommendedText}>Get exclusive betting tips and premium predictions</p>
          <button style={styles.upgradeBtn}>View VIP Plans</button>
        </div>
      </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 1000,
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Inter, sans-serif",
    color: "#e6e6e6",
  },
  profileHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#232323",
    padding: "30px",
    borderRadius: 8,
    marginBottom: 30,
    borderLeft: "4px solid #ff5347",
  },
  profileInfo: {
    display: "flex",
    alignItems: "center",
    gap: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: "50%",
    background: "#ff5347",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    fontWeight: 900,
    color: "#fff",
  },
  username: {
    margin: "0 0 5px 0",
    fontSize: 24,
    fontWeight: 700,
  },
  memberSince: {
    margin: 0,
    color: "#999",
    fontSize: 14,
  },
  logoutBtn: {
    padding: "10px 20px",
    background: "#ff2e2e",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 14,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16,
    marginBottom: 30,
  },
  statCard: {
    background: "#232323",
    padding: "20px",
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    gap: 12,
    border: "1px solid #3b3b3b",
  },
  statLabel: {
    margin: 0,
    fontSize: 12,
    color: "#999",
    textTransform: "uppercase",
  },
  statValue: {
    margin: "5px 0 0 0",
    fontSize: 24,
    fontWeight: 700,
    color: "#fff",
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 16,
    color: "#fff",
    borderBottom: "2px solid #ff5347",
    paddingBottom: 10,
  },
  tipsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: 16,
  },
  tipCard: {
    background: "#232323",
    padding: "16px",
    borderRadius: 8,
    border: "1px solid #3b3b3b",
  },
  tipHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  tipMatch: {
    fontWeight: 600,
    fontSize: 14,
  },
  tipBadge: {
    padding: "4px 8px",
    borderRadius: 4,
    fontSize: 10,
    fontWeight: 700,
    color: "#fff",
  },
  tipText: {
    margin: "8px 0",
    fontSize: 13,
    color: "#cfcfcf",
  },
  tipDate: {
    color: "#666",
    fontSize: 12,
  },
  emptyState: {
    textAlign: "center",
    color: "#999",
    padding: "40px 20px",
    background: "#232323",
    borderRadius: 8,
  },
  infoBox: {
    background: "#232323",
    padding: "20px",
    borderRadius: 8,
    border: "1px solid #3b3b3b",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #3b3b3b",
  },
  infoLabel: {
    color: "#999",
    fontWeight: 600,
  },
  infoValue: {
    color: "#fff",
    fontWeight: 600,
  },
  recommendedBox: {
    background: "linear-gradient(135deg, #ff5347 0%, #ff2e2e 100%)",
    padding: "30px",
    borderRadius: 8,
    textAlign: "center",
    color: "#fff",
  },
  recommendedTitle: {
    fontSize: 20,
    fontWeight: 700,
    margin: "15px 0 10px 0",
  },
  recommendedText: {
    fontSize: 14,
    marginBottom: 20,
    opacity: 0.9,
  },
  upgradeBtn: {
    padding: "12px 28px",
    background: "#fff",
    color: "#ff5347",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 14,
  },
};
