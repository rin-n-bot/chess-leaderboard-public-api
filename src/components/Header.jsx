// page title and subtitle
export default function Header() {
  return (
    <header style={{ textAlign: "center", marginBottom: "2rem" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.4rem", color: "#D4AF37" }}>
        World Chess Leaderboard
      </h1>
      <p style={{ color: "#888" }}>Top players from the Chess.com public API</p>
    </header>
  );
}