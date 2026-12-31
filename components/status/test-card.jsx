const BARS = [
  "bg-paper",
  "bg-yellow-9",
  "bg-cyan-9",
  "bg-green-11",
  "bg-pink-11",
  "bg-red-9",
  "bg-indigo-9",
];

export function TestCard({ caption = "SIDD.STUDIO" }) {
  return (
    <div
      role="img"
      aria-label={`Colour bars: ${caption}`}
      className="flex flex-col"
    >
      <div className="grid h-32 grid-cols-7">
        {BARS.map((bar) => (
          <span key={bar} className={bar} />
        ))}
      </div>
      <div className="grid h-6 grid-cols-7">
        {[...BARS].reverse().map((bar, index) => (
          <span key={bar} className={index % 2 ? "bg-ink" : bar} />
        ))}
      </div>
      <div className="bg-ink checker-indigo-9 flex h-16 items-center justify-center bg-size-[10px_10px]">
        <span className="pixel border-paper bg-ink text-paper border-2 px-4">
          {caption}
        </span>
      </div>
    </div>
  );
}
