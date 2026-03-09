// categories
export const CATEGORIES = ["live_rapid", "live_bullet", "live_blitz", "tactics"];

export const CAT_META = {
  live_rapid:  { label: "Rapid",   icon: "⚡" },
  live_bullet: { label: "Bullet",  icon: "🔥" },
  live_blitz:  { label: "Blitz",   icon: "⚔️"  },
  tactics:     { label: "Tactics", icon: "🧩" },
};

// rank color
export function getRankColor(rank) {
  if (rank === 1) return "#F0D060";
  if (rank === 2) return "#C0C8D8";
  if (rank === 3) return "#CD7F32";
  return "#555";
}

// country
const COUNTRY_NAMES = new Intl.DisplayNames(["en"], { type: "region" });

export function getCountryName(url) {
  if (!url) return "—";
  const code = url.split("/").pop().toUpperCase();
  try { return COUNTRY_NAMES.of(code) || code; }
  catch { return code; }
}