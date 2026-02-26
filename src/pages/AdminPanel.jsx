import { useState, useEffect } from "react";

// Top 5 European leagues
const LEAGUES = ["EPL", "La Liga", "Bundesliga", "Serie A", "Ligue 1"];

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

export default function AdminPanel() {
  // Load from LocalStorage or start empty
  const [matches, setMatches] = useState(() => {
    const saved = localStorage.getItem("matches");
    return saved ? JSON.parse(saved) : {};
  });

  const [collapsed, setCollapsed] = useState(
    LEAGUES.reduce((acc, league) => ({ ...acc, [league]: false }), {})
  );

  // Save to LocalStorage whenever matches change
  useEffect(() => {
    localStorage.setItem("matches", JSON.stringify(matches));
  }, [matches]);

  const toggleLeague = (league) => {
    setCollapsed({ ...collapsed, [league]: !collapsed[league] });
  };

  const addMatch = (league) => {
    const newMatch = {
      homeTeam: "",
      awayTeam: "",
      startTime: "",
      homeOdds: "",
      drawOdds: "",
      awayOdds: "",
      tip: "",
      tipType: "free",
    };
    setMatches({
      ...matches,
      [league]: matches[league] ? [...matches[league], newMatch] : [newMatch],
    });
  };

  const updateMatch = (league, index, field, value) => {
    const newLeagueMatches = [...matches[league]];
    newLeagueMatches[index][field] = value;
    setMatches({ ...matches, [league]: newLeagueMatches });
  };

  const deleteMatch = (league, index) => {
    const newLeagueMatches = matches[league].filter((_, i) => i !== index);
    setMatches({ ...matches, [league]: newLeagueMatches });
  };

  return (
    <div style={{ padding: 20, paddingTop: "5em", fontFamily: "Inter, sans-serif", color: "#e6e6e6", background: "#171717", minHeight: "100vh" }}>
      <Marquee text="New member bonuses: Refer a friend and earn exclusive tips!" />
      <h1 style={{ marginBottom: 24, fontSize: "clamp(20px, 5vw, 32px)" }}>Admin Panel - Matches & Tips</h1>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {LEAGUES.map((league) => (
          <section key={league} style={{ marginBottom: 20, border: "1px solid #432b2b", borderRadius: 8, background: "#232323" }}>
            <div
              style={{ padding: 12, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1f1f1f", borderRadius: "8px 8px 0 0" }}
              onClick={() => toggleLeague(league)}
            >
              <strong>{league}</strong>
              <span>{collapsed[league] ? "▼" : "▲"}</span>
            </div>

            {!collapsed[league] && (
              <div style={{ padding: 12, overflowX: "auto" }}>
                <table border="1" cellPadding="6" cellSpacing="0" style={{ width: "100%", color: "#fff", fontSize: "clamp(12px, 2vw, 14px)", minWidth: 800 }}>
                  <thead>
                    <tr>
                      <th>Home Team</th>
                      <th>Away Team</th>
                      <th>Start Time</th>
                      <th>Home Odds</th>
                      <th>Draw Odds</th>
                      <th>Away Odds</th>
                      <th>Tip</th>
                      <th>Tip Type</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matches[league]?.map((m, i) => (
                      <tr key={i}>
                        {Object.keys(m).map((key) => (
                          <td key={key}>
                            {key === "tipType" ? (
                              <select value={m[key]} onChange={(e) => updateMatch(league, i, key, e.target.value)} style={{ width: "100%", padding: 4, fontSize: "clamp(12px, 2vw, 14px)" }}>
                                <option value="free">Free</option>
                                <option value="vip">VIP</option>
                              </select>
                            ) : (
                              <input
                                value={m[key]}
                                onChange={(e) => updateMatch(league, i, key, e.target.value)}
                                style={{ width: "100%", padding: 4, fontSize: "clamp(12px, 2vw, 14px)" }}
                              />
                            )}
                          </td>
                        ))}
                        <td>
                          <button onClick={() => deleteMatch(league, i)} style={{ background: "#ff5347", color: "#fff", border: "none", borderRadius: 4, padding: "4px 8px", fontSize: "clamp(12px, 2vw, 14px)", width: "100%", cursor: "pointer" }}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button onClick={() => addMatch(league)} style={{ marginTop: 10, background: "#ff5347", color: "#fff", border: "none", borderRadius: 6, padding: "8px 12px", cursor: "pointer", fontSize: "clamp(12px, 2vw, 14px)" }}>Add Match</button>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}