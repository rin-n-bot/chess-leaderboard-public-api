import { CATEGORIES, CAT_META } from "../utils/chess";

// category and search bar
export default function Controls({ category, setCategory, search, setSearch }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>

      {/* tabs */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => { setCategory(cat); setSearch(""); }}
            style={{
              padding: "8px 16px", borderRadius: 8, cursor: "pointer",
              background: "transparent", fontSize: "0.9rem",
              border: `1px solid ${cat === category ? "#D4AF37" : "#333"}`,
              color: cat === category ? "#D4AF37" : "#888",
              fontWeight: cat === category ? 600 : 400,
            }}
          >
            {CAT_META[cat].icon} {CAT_META[cat].label}
          </button>
        ))}
      </div>

      {/* search */}
      <input
        type="text"
        placeholder="Search player..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 8, color: "#eee", padding: "8px 14px", fontSize: "0.9rem", width: 200, outline: "none" }}
      />
    </div>
  );
}