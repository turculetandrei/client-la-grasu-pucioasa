/* Type-only stand-in for the real logo (red box banner). The owner must supply the vector logo. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-start leading-none ${className}`}>
      <span
        className="font-display bg-rosu px-3 pb-1.5 pt-2 text-[1.35rem] text-box"
        style={{ clipPath: "polygon(6px 0, calc(100% - 6px) 0, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0 calc(100% - 6px), 0 6px)" }}
      >
        La Grasu&rsquo;
      </span>
      <span className="mt-1 pl-0.5 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-rosu">Pucioasa</span>
    </span>
  );
}
