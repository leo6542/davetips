import { useEffect, useMemo, useState } from "react";
import { FaHeart, FaRegHeart, FaThumbsUp, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useAuth } from "../auth";

export default function TipsToday() {
  const { isAuth, username } = useAuth();

  const [matches] = useState(() => {
    try {
      const saved = localStorage.getItem("matches");
      if (saved) {
        const data = JSON.parse(saved);
        return Object.values(data).flat();
      }
    } catch (e) {
      console.warn("Failed to parse matches", e);
    }
    return [];
  });

  const [interactions, setInteractions] = useState(() => {
    try {
      const raw = localStorage.getItem("tipsInteractions");
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      const raw = localStorage.getItem("notifications");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem("tipsInteractions", JSON.stringify(interactions));
  }, [interactions]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  // Toast auto-remove
  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((t) => setTimeout(() => {
      setToasts((prev) => prev.filter((p) => p.id !== t.id));
    }, 1500));
    return () => timers.forEach(clearTimeout);
  }, [toasts]);

  const addNotification = (text, level = "info") => {
    // eslint-disable-next-line
    const noteId = Date.now() + Math.random();
    const note = { id: noteId, text, level, time: new Date().toISOString() };
    setToasts((t) => [note, ...t]);
    setNotifications((n) => {
      const next = [note, ...n].slice(0, 50);
      return next;
    });
  };

  const ensureUserEntry = (matchId) => {
    setInteractions((prev) => {
      const next = { ...prev };
      if (!next[matchId]) next[matchId] = { users: {} };
      if (!next[matchId].users[username]) next[matchId].users[username] = { liked: false, feedback: null };
      return next;
    });
  };

  const handleLike = (match) => {
    if (!isAuth) {
      addNotification("Please log in to like tips.", "warn");
      return;
    }
    const id = match.id ?? `${match.homeTeam}-${match.awayTeam}-${match.startTime}`;
    setInteractions((prev) => {
      const next = { ...prev };
      if (!next[id]) next[id] = { users: {} };
      const user = next[id].users[username] || { liked: false, feedback: null };
      user.liked = !user.liked;
      next[id].users[username] = user;
      return next;
    });
    addNotification(userMessage(isAuth, username, "like toggled"));
  };

  const handleFeedback = (match, type) => {
    if (!isAuth) {
      addNotification("Please log in to send feedback.", "warn");
      return;
    }
    const id = match.id ?? `${match.homeTeam}-${match.awayTeam}-${match.startTime}`;
    setInteractions((prev) => {
      const next = { ...prev };
      if (!next[id]) next[id] = { users: {} };
      const user = next[id].users[username] || { liked: false, feedback: null };
      user.feedback = user.feedback === type ? null : type;
      next[id].users[username] = user;
      return next;
    });
    addNotification(type === "down" ? "Thanks for the feedback!" : "Feedback recorded.", "info");
  };

  const userMessage = (isAuthFlag, user, fallback) => {
    if (!isAuthFlag) return fallback;
    return `@${user}: ${fallback}`;
  };

  const countsFor = (match) => {
    const id = match.id ?? `${match.homeTeam}-${match.awayTeam}-${match.startTime}`;
    const record = interactions[id];
    if (!record || !record.users) return { likes: 0, up: 0, down: 0, me: { liked: false, feedback: null } };
    const users = Object.values(record.users);
    const likes = users.filter((u) => u.liked).length;
    const up = users.filter((u) => u.feedback === "up").length;
    const down = users.filter((u) => u.feedback === "down").length;
    const me = username && record.users[username] ? record.users[username] : { liked: false, feedback: null };
    return { likes, up, down, me };
  };

  const displayMatches = useMemo(() => matches, [matches]);

  return (
    <div style={{ padding: 20, paddingTop: "8.5em", fontFamily: "Inter, sans-serif", color: "#e6e6e6", background: "#171717", minHeight: "100vh" }}>
      <h1>Today's Tips</h1>
      {displayMatches.length === 0 && <p>No tips yet. Admin, add matches in Admin Panel.</p>}

      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        {displayMatches.map((m) => {
          const id = m.id ?? `${m.homeTeam}-${m.awayTeam}-${m.startTime}`;
          const { likes, up, down, me } = countsFor(m);
          return (
            <div key={id} style={{ background: "#232323", padding: 12, borderRadius: 8, border: "1px solid rgba(255,255,255,0.03)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{m.homeTeam} vs {m.awayTeam} <small style={{ color: "#9a9a9a" }}>({m.startTime})</small></div>
                <div style={{ fontSize: 13, color: "#bdbdbd", marginTop: 6 }}>
                  Odds: {m.homeOdds} | {m.drawOdds} | {m.awayOdds}
                </div>
                <div style={{ marginTop: 8 }}>
                  Tip: <span style={{ color: m.tipType === "vip" ? "#ff2e2e" : "#c8ffd1", fontWeight: 600 }}>{m.tip} ({m.tipType?.toUpperCase()})</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button aria-label="like" onClick={() => { ensureUserEntry(id); handleLike(m); }} style={iconButtonStyle()}>
                  {me.liked ? <FaHeart color="#ff5a5a" /> : <FaRegHeart />}
                  <span style={{ marginLeft: 6 }}>{likes}</span>
                </button>

                <button aria-label="thumbs-up" onClick={() => { ensureUserEntry(id); handleFeedback(m, "up"); }} style={iconButtonStyle()}>
                  <FaThumbsUp color={me.feedback === "up" ? "#6fe86f" : undefined} />
                  <span style={{ marginLeft: 6 }}>{up}</span>
                </button>

                <button aria-label="feedback-down" onClick={() => { ensureUserEntry(id); handleFeedback(m, "down"); }} style={iconButtonStyle()}>
                  <FaTimes color={me.feedback === "down" ? "#ff8b8b" : undefined} />
                  <span style={{ marginLeft: 6 }}>{down}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ position: "fixed", right: 18, top: 80, width: 320, zIndex: 9999 }}>
        {toasts.map((t) => (
          <div key={t.id} style={{ background: t.level === "warn" ? "#3f2a2a" : "#202020", color: "#fff", padding: 10, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.5)", marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 13 }}>{t.text}</div>
              <button onClick={() => setToasts((s) => s.filter((x) => x.id !== t.id))} style={{ background: "transparent", border: "none", color: "#bbb", cursor: "pointer" }}><FaTimes /></button>
            </div>
            <div style={{ fontSize: 11, color: "#9a9a9a", marginTop: 6 }}>{new Date(t.time).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>

      <div style={{ position: "fixed", left: 18, bottom: 18, color: "#cfcfcf", background: "rgba(0,0,0,0.3)", padding: 10, borderRadius: 8 }}>
        {/* <div style={{ fontSize: 13, marginBottom: 6 }}>Notifications stored: {notifications.length}</div> */}
        {!isAuth && <div style={{ fontSize: 13 }}>You must <Link to="/users-login">log in</Link> to interact.</div>}
      </div>
    </div>
  );
}

function iconButtonStyle() {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 8px",
    borderRadius: 6,
    background: "transparent",
    color: "#e6e6e6",
    border: "1px solid rgba(255,255,255,0.04)",
    cursor: "pointer",
  };
}
