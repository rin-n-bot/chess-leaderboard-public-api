export const CATEGORIES = ["live_rapid", "live_bullet", "live_blitz", "tactics"];


export const CAT_META = {
  live_rapid:  { label: "Rapid",   icon: "⚡" },
  live_bullet: { label: "Bullet",  icon: "🔥" },
  live_blitz:  { label: "Blitz",   icon: "⚔️"  },
  tactics:     { label: "Tactics", icon: "🧩" },
};


export function getRankColorClass(rank) {
  if (rank === 1) return "text-[#FFD700]"; // gold
  if (rank === 2) return "text-[#C0C0C0]"; // silver
  if (rank === 3) return "text-[#CD7F32]"; // bronze
  return "text-[#555]";
}

export function getRankBadgeClass(rank) {
  if (rank === 1) return "bg-[#FFD700] text-[#111]"; // gold
  if (rank === 2) return "bg-[#C0C0C0] text-[#111]"; // silver
  if (rank === 3) return "bg-[#CD7F32] text-[#111]"; // bronze
  return "";
}


const COUNTRY_NAMES = new Intl.DisplayNames(["en"], { type: "region" });


export function getCountryName(url) {
  if (!url) return "—";
  const code = url.split("/").pop().toUpperCase();
  try { return COUNTRY_NAMES.of(code) || code; }
  catch { return code; }
}


export function getCountryFlagUrl(url) {
  if (!url) return null;
  const code = url.split("/").pop().toLowerCase();
  return `https://flagcdn.com/w40/${code}.png`;
}