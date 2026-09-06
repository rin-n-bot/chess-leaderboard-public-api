export default function PlayerCardSkeleton() {

  return (
    <div className="animate-pulse rounded-[10px] border border-[#1a1a1a] bg-[#1a1a1a] p-4">


      {/* rank */}
      <div className="mb-3 h-5 w-10 rounded bg-[#222]" />


      {/* avatar and username */}
      <div className="mb-3.5 flex items-center gap-2.5">
        <div className="h-10.5 w-10.5 rounded-full bg-[#222]" />
        <div className="flex flex-col gap-1.5">
          <div className="h-3.5 w-24 rounded bg-[#222]" />
          <div className="h-2.5 w-16 rounded bg-[#222]" />
        </div>
      </div>


      {/* player info */}
      <div className="flex flex-col gap-1.5 border-t border-[#1a1a1a] pt-3">
        <div className="h-2.5 w-full rounded bg-[#222]" />
        <div className="h-2.5 w-full rounded bg-[#222]" />
        <div className="h-2.5 w-2/3 rounded bg-[#222]" />
      </div>


    </div>
  );

}
