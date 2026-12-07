"use client";

import { useSyncExternalStore } from "react";
import { business } from "@/lib/data";

const DAYS = ["Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă", "Duminică"];

const noop = () => () => {};

export default function WeekHours() {
  // Weekday in Pucioasa; null on the server so SSR never guesses the visitor's day.
  const today = useSyncExternalStore(
    noop,
    () => {
      const wd = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", weekday: "short" }).format(new Date());
      return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(wd);
    },
    () => null,
  );

  const { open, close } = business.hours;
  return (
    <dl className="mt-4 grid grid-cols-[1fr_auto] gap-y-1.5 text-base">
      {DAYS.map((d, i) => (
        <div key={d} className={`contents ${today === i ? "font-bold text-rosu" : ""}`}>
          <dt>
            {d}
            {today === i && <span className="ml-2 font-marker text-lg">azi</span>}
          </dt>
          <dd className="tabular-nums">
            {open}:00 – {close}:00
          </dd>
        </div>
      ))}
    </dl>
  );
}
