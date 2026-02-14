export function OrnamentalDivider({ symbol = "❧" }: { symbol?: string }) {
  return (
    <div className="flex items-center gap-4 my-12 px-4">
      <div className="flex-1 h-px bg-gradient-to-l from-sepia/60 to-transparent" />
      <span
        className="text-gold text-2xl select-none"
        style={{ fontFamily: "serif" }}
      >
        {symbol}
      </span>
      <div className="flex-1 h-px bg-gradient-to-r from-sepia/60 to-transparent" />
    </div>
  );
}
