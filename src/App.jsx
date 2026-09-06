import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Header from "./components/Header";
import Controls from "./components/Controls";
import PlayerCard from "./components/PlayerCard";
import PlayerCardSkeleton from "./components/PlayerCardSkeleton";
import ChessBackground from "./components/ChessBackground";


const API_URL = "https://api.chess.com/pub/leaderboards";

const GRID = "grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3.5";


export default function App() {


  const [players,  setPlayers]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const [category, setCategory] = useState("live_rapid");
  const [search,   setSearch]   = useState("");



  const fetchPlayers = useCallback(async function () {
    setLoading(true);
    setError(null);
    try {
      // the Chess.com API sends Access-Control-Allow-Origin: *,
      // so it can be called directly from the browser in dev AND production
      const res = await axios.get(API_URL);
      setPlayers(res.data[category] || []);
    } catch {
      setError("Failed to load data.");
    } finally {
      setLoading(false);
    }
 }, [category]);


  useEffect(() => { fetchPlayers(); }, [fetchPlayers]);


  const filtered = players
    .filter((p) => p.username.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 12);


  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1a1a1a] px-6 py-8 text-[#eee]">

      <ChessBackground />

      <div className="relative mx-auto max-w-200">

        <Header />

        <Controls
          category={category} setCategory={setCategory}
          search={search}     setSearch={setSearch}
        />


        {/* loading */}
        {loading && (
          <div className={GRID}>
            {Array.from({ length: 12 }, (_, i) => (
              <PlayerCardSkeleton key={i} />
            ))}
          </div>
        )}


        {/* error */}
        {error && !loading && (
          <div className="py-20 text-center">
            <p className="mb-4 text-[#f87171]">{error}</p>
            <button
              onClick={fetchPlayers}
              className="cursor-pointer rounded-lg border-none bg-white px-5 py-2 font-semibold text-[#111]"
            >
              Retry
            </button>
          </div>
        )}


        {/* player cards */}
        {!loading && !error && (
          <>

            {filtered.length === 0 ? (
              <p className="py-20 text-center text-[#666]">
                No players found for "{search}"
              </p>
            ) : (
              <>
                <div className={GRID}>
                  {filtered.map((player, i) => (
                    <PlayerCard key={player.username} player={player} index={i} />
                  ))}
                </div>
              </>
            )}

          </>
        )}


      {/* footer: credit & data note */}
        <footer className="mt-30 mb-5 flex flex-col items-center gap-1 text-center">

          <p className="text-[15px] font-medium text-[#888]">
            Leaderboard data by{" "}
            <a
              href="https://www.chess.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white transition-colors duration-150 hover:text-[#81b64c]"
            >
              chess.com
            </a>
          </p>

          <p className="text-[15px] font-medium italic text-[#555]">
            Numbers shown are the latest available at this time and are for viewing only.
          </p>

        </footer>

      </div>
    </div>
  );

}