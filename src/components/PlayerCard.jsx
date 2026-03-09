import { getRankColor, getCountryName } from "../utils/chess";

// single player card
export default function PlayerCard({ player, index }) {
  const rankColor = getRankColor(player.rank);
  const country   = getCountryName(player.country);
  const avatar    = player.avatar || `https://api.dicebear.com/7.x/pixel-art/svg?seed=${player.username}`;

  return (
    <div
      className="card-enter"
      style={{
        animationDelay: `${index * 30}ms`,
        background: "#1a1a1a",
        border: "1px solid #2a2a2a",
        borderRadius: 10,
        padding: "16px",
        transition: "border-color 0.2s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = "#D4AF37"}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = "#2a2a2a"}
    >
      {/* rank */}
      <p style={{ fontSize: "1.3rem", fontWeight: 700, color: rankColor, marginBottom: 12 }}>
        #{player.rank}
      </p>

      {/* avatar and username */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <img
          src={avatar}
          onError={(e) => { e.target.src = avatar; }}
          style={{ width: 42, height: 42, borderRadius: "50%", background: "#222" }}
        />
        <div>
          <p style={{ fontWeight: 600, color: "#b3b3b3" }}>{player.username}</p>
          <p style={{ fontSize: "0.8rem", color: "#666", marginTop: 2 }}>{country}</p>
        </div>
      </div>

      {/* player info */}
      <div style={{ borderTop: "1px solid #2a2a2a", paddingTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
        <Row label="Rating"  value={player.score} />
        <Row label="Status"  value={player.status || "member"} />
        <Row label="Country" value={country} />
        {player.win_percentage != null && <Row label="Win %" value={`${player.win_percentage}%`} />}
      </div>
    </div>
  );
}

// helper for info rows
function Row({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
      <span style={{ color: "#444" }}>{label}</span>
      <span style={{ color: "#888", fontWeight: 500 }}>{value}</span>
    </div>
  );
}