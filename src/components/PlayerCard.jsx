import { getRankColorClass, getRankBadgeClass, getCountryName, getCountryFlagUrl } from "../utils/chess";


export default function PlayerCard({ player, index }) {


  const rankColor = getRankColorClass(player.rank);
  const country   = getCountryName(player.country);
  const flagUrl   = getCountryFlagUrl(player.country);
  const avatar    = player.avatar || `https://api.dicebear.com/7.x/pixel-art/svg?seed=${player.username}`;


  return (
    <div
      className="relative animate-fade-up overflow-hidden rounded-[10px] border border-[#1f1f1f] bg-[#1f1f1f] p-4 transition-colors duration-200 hover:border-[#81b64c]"
      style={{ animationDelay: `${index * 30}ms` }}
    >

      {/* subtle shine in the bottom-right corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.04),transparent_60%)]"
      />


      {/* rank */}
      <div className="mb-3">
        {player.rank <= 3 ? (
          <span className={`inline-block rounded-md px-2.5 py-1 text-[1.1rem] font-bold leading-none ${getRankBadgeClass(player.rank)}`}>
            {player.rank}
          </span>
        ) : (
          <span className={`text-lg font-bold ${rankColor}`}>#{player.rank}</span>
        )}
      </div>


      {/* avatar and username */}
      <div className="mb-3.5 flex items-center gap-2.5">
        <img
          src={avatar}
          onError={(e) => {
            if (player.avatar) e.currentTarget.src = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${player.username}`;
          }}
          className="h-10.5 w-10.5 rounded-full bg-[#222]"
        />
        <div>
          <p className="font-semibold text-white">{player.username}</p>
          {flagUrl ? (
            <img
              src={flagUrl}
              alt={country}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
              className="mt-1 h-3.5 w-auto rounded-xs ring-1 ring-white/10"
            />
          ) : (
            <p className="mt-0.5 text-[0.8rem] text-[#666]">{country}</p>
          )}
        </div>
      </div>


      {/* player info */}
      <div className="flex flex-col gap-1.5 border-t border-[#2a2a2a] pt-3">
        <Row label="Rating"  value={player.score} />
        <Row label="Status"  value={player.status || "member"} />
        <Row label="Country" value={country} />
        {player.win_percentage != null && <Row label="Win %" value={`${player.win_percentage}%`} />}
      </div>


    </div>
  );

}


function Row({ label, value }) {

  return (
    <div className="flex justify-between text-[0.85rem]">
      <span className="font-medium text-[#555]">{label}</span>
      <span className="font-semibold text-[#888]">{value}</span>
    </div>
  );

}