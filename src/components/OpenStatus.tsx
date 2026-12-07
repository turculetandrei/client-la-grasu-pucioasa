"use client";

import { useEffect, useState } from "react";
import { getOpenState, type OpenState } from "@/lib/hours";

/** Live "deschis acum / închis" pill, computed in Europe/Bucharest. Rendered after mount to avoid hydration drift. */
export default function OpenStatus({ tone = "light", showDetail = true }: { tone?: "light" | "dark"; showDetail?: boolean }) {
  const [state, setState] = useState<OpenState | null>(null);

  useEffect(() => {
    const update = () => setState(getOpenState());
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  const text = tone === "dark" ? "text-box" : "text-jar";

  return (
    <span className={`inline-flex items-center gap-2 text-sm font-semibold ${text}`} aria-live="polite">
      <span className="relative flex size-2.5" aria-hidden>
        {state?.open && <span className="absolute inline-flex size-full animate-ping rounded-full [animation-iteration-count:4] bg-[#3fae5a] opacity-60" />}
        <span className={`relative inline-flex size-2.5 rounded-full ${state ? (state.open ? "bg-[#3fae5a]" : "bg-rosu") : "bg-current opacity-30"}`} />
      </span>
      {state ? (
        <span>
          {state.label}
          {showDetail && <span className="font-normal opacity-75"> · {state.detail}</span>}
        </span>
      ) : (
        <span className="opacity-60">Program 10–22</span>
      )}
    </span>
  );
}
