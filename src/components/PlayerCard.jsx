import { getRankColorClass, getRankBadgeClass, getCountryName, getCountryFlagUrl } from "../utils/chess";


export default function PlayerCard({ player, index }) {


  const rankColor = getRankColorClass(player.rank);
  const country   = getCountryName(player.country);
  const flagUrl   = getCountryFlagUrl(player.country);
  const avatar    = player.avatar || `https://api.dicebear.com/7.x/pixel-art/svg?seed=${player.username}`;


  return (
    <div
      className="relative animate-fade-up overflow-hidden rounded-[10px] border border-[#1f1f1f] bg-[#1f1f1f] p-4 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#81b64c]"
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
          <span className={`relative inline-block overflow-hidden rounded-md px-2.5 py-1 text-md font-bold leading-none ${getRankBadgeClass(player.rank)}`}>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-1/2 w-full bg-linear-to-b from-white/60 via-white/30 to-transparent mix-blend-overlay"
            />
            <span className="relative z-10">{player.rank}</span>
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
          <p className="truncate font-semibold text-white">{player.username}</p>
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

        {/* title row: badge for titles, plain text for members */}
        <div className="flex justify-between text-[0.8rem]">
          <span className="font-medium text-[#555]">Title</span>
          {player.title ? (
            <span className="inline-flex items-center rounded-[3px] bg-[#8B0000] px-1 py-0.5 text-[0.55rem] font-bold leading-none text-white">
              {player.title}
            </span>
          ) : (
            <span className="font-semibold text-[#888]">Member</span>
          )}
        </div>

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