import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { CATEGORIES, CAT_META } from "../utils/chess";


export default function Controls({ category, setCategory, search, setSearch }) {


  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const current = CAT_META[category];



  useEffect(() => {

    if (!open) return;


    function handleClick(e) {
      if (!dropdownRef.current.contains(e.target)) setOpen(false);
    }

    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }


    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };

  }, [open]);



  function select(cat) {
    setCategory(cat);
    setSearch("");
    setOpen(false);
  }



  const fieldClass = "w-full rounded-lg bg-[#1f1f1f] py-3 pl-10 text-[0.9rem] text-[#eee] outline-none";

  const optionClass = (active) =>
    `flex w-full cursor-pointer items-center gap-2 px-3.5 py-3 text-left text-[0.9rem] transition-colors duration-150 ${
      active
        ? "bg-[#81b64c]/10 text-[#81b64c]"
        : "text-[#888] hover:bg-[#81b64c]/10 hover:text-[#eee]"
    }`;


  return (
    <div className="mb-10 flex w-full flex-wrap items-center gap-3">


      {/* search */}
      <div className="relative min-w-37.5 flex-1">

        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#666]" />

        <input
          type="text"
          placeholder="Search a player"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`${fieldClass} border border-[#1f1f1f] ${search ? "pr-10" : "pr-3.5"}`}
        />


        {/* instant clear: only visible while there is text */}
        {search && (
          <button
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#666] transition-colors duration-150 hover:bg-[#81b64c]/10 hover:text-[#eee]"
          >
            <X className="h-4 w-4" />
          </button>
        )}

      </div>


      {/* category dropdown */}
      <div ref={dropdownRef} className="relative min-w-37.5 flex-1">

        <button
          onClick={() => setOpen(!open)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border bg-[#1f1f1f] px-3.5 py-3 text-[0.9rem] transition-colors duration-200 ${
            open
              ? "border-[#81b64c] text-[#eee]"
              : "border-[#1f1f1f] text-[#eee] hover:border-[#81b64c]/60"
          }`}
        >

          {current.icon} {current.label}

          <svg
            viewBox="0 0 16 16"
            className={`h-3.5 w-3.5 fill-none stroke-current stroke-2 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          >
            <path d="M3 6 l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

        </button>


        {/* dropdown menu */}
        <div
          role="listbox"
          className={`absolute top-full left-0 z-20 mt-2 w-full origin-top overflow-hidden rounded-xl bg-[#1f1f1f] shadow-xl shadow-black/30 transition-all duration-200 ease-out ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-1 scale-[0.97] opacity-0"
          }`}
        >

          {CATEGORIES.map((cat) => {

            const active = cat === category;

            return (
              <button
                key={cat}
                role="option"
                aria-selected={active}
                onClick={() => select(cat)}
                className={optionClass(active)}
              >

                {CAT_META[cat].icon} {CAT_META[cat].label}

                {active && (
                  <svg viewBox="0 0 16 16" className="ml-auto h-3.5 w-3.5 fill-none stroke-current stroke-2">
                    <path d="M3 8.5 l3.5 3.5 6.5-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}

              </button>
            );

          })}

        </div>

      </div>

    </div>
  );

}
