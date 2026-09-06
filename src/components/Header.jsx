/* podium centerpiece: 2nd / 1st / 3rd stack, pawn on the winner */
function Podium({ className }) {

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">

      {/* steps - winner in chess.com green, the rest muted */}
      <rect x="2" y="15" width="8.5" height="15" rx="1.5" className="fill-white/15" />
      <rect x="11.75" y="8" width="8.5" height="22" rx="1.5" className="fill-[#81b64c]" />
      <rect x="21.5" y="19" width="8.5" height="11" rx="1.5" className="fill-white/15" />


      {/* rank numbers, knocked out of the steps */}
      <text x="6.25" y="23" fontSize="8" fontWeight="bold" textAnchor="middle" className="fill-[#111]">2</text>
      <text x="16" y="16" fontSize="8" fontWeight="bold" textAnchor="middle" className="fill-[#111]">1</text>
      <text x="25.75" y="27" fontSize="8" fontWeight="bold" textAnchor="middle" className="fill-[#111]">3</text>

    </svg>
  );

}

export default function Header() {

  return (
    <header className="mt-10 mb-20 text-center sm:mt-10 sm:mb-20">

      {/* podium centerpiece */}
      <Podium className="mx-auto mb-8 h-24 w-auto" />

      {/* title */}
      <h1 className="font-sans text-4xl leading-tight tracking-tight font-semibold text-white sm:text-4xl">
        World Chess Leaderboard
      </h1>

      {/* subtitle with the chess.com logo */}
      <p className="mt-4 flex items-center justify-center gap-1.5 text-[#888] font-medium">

        Current Top #12 players on

        {/* chess.com logo in a soft container */}
        <span className="inline-flex items-center gap-px rounded-lg bg-[#1f1f1f] px-2 py-1">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#81b64c]" aria-hidden="true">
            <path d="M12 3.4a3.3 3.3 0 0 1 0 6.6 3.3 3.3 0 0 1 0-6.6zM9.4 11h5.2l.5 1.5H8.9L9.4 11zM9.9 13.5h4.2l1.5 5.2H8.4l1.5-5.2zM7.7 19.4h8.6c.5 0 .9.4.9.9s-.4.9-.9.9H7.7c-.5 0-.9-.4-.9-.9s.4-.9.9-.9z" />
          </svg>
          <span className="text-[1.05rem] font-semibold text-white">Chess.com</span>
        </span>

      </p>

    </header>
  );

}