import { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import Controls from "./components/Controls";
import PlayerCard from "./components/PlayerCard";

// chess.com public API
const API_URL = "https://api.chess.com/pub/leaderboards";

export default function App() {
  const [players,  setPlayers]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const [category, setCategory] = useState("live_rapid");
  const [search,   setSearch]   = useState("");

  // re-fetch whenever the category tab changes
  useEffect(() => { fetchPlayers(); }, [category]);

  async function fetchPlayers() {
    setLoading(true);
    setError(null);
    try {
      const proxyURL = API_URL.replace("https://api.chess.com/pub", "/chess-api"); // bypass CORS
      const res = await axios.get(proxyURL);
      setPlayers(res.data[category] || []);
    } catch (err) {
      setError("Failed to load data.");
    } finally {
      setLoading(false);
    }
  }

  // search input, limit to 12 players
  const filtered = players
    .filter((p) => p.username.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 12);

  return (
    <div style={{ minHeight: "100vh", background: "#111", color: "#eee", padding: "2rem 1.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        <Header />

        <Controls
          category={category} setCategory={setCategory}
          search={search}     setSearch={setSearch}
        />

        {/* loading */}
        {loading && (
          <p style={{ textAlign: "center", color: "#666", padding: "5rem 0" }}>Loading...</p>
        )}

        {/* error */}
        {error && !loading && (
          <div style={{ textAlign: "center", padding: "5rem 0" }}>
            <p style={{ color: "#f87171", marginBottom: 16 }}>{error}</p>
            <button
              onClick={fetchPlayers}
              style={{ background: "#fff", color: "#111", padding: "8px 20px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600 }}
            >
              Retry
            </button>
          </div>
        )}

        {/* player cards */}
        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <p style={{ textAlign: "center", color: "#666", padding: "5rem 0" }}>
                No players found for "{search}"
              </p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
                {filtered.map((player, i) => (
                  <PlayerCard key={player.username} player={player} index={i} />
                ))}
              </div>
            )}
            <p style={{ textAlign: "center", color: "#444", fontSize: "0.8rem", marginTop: "1.5rem" }}>
              Showing {filtered.length} players of {category.replace("live_", "")} leaderboard
            </p>
          </>
        )}

      </div>
    </div>
  );
}