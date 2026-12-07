import { business } from "./data";

export type OpenState = { open: boolean; label: string; detail: string };

/** Current hour/minute in Pucioasa, regardless of the visitor's timezone. */
function nowInRomania(date = new Date()) {
  const parts = new Intl.DateTimeFormat("ro-RO", {
    timeZone: "Europe/Bucharest",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h + m / 60;
}

export function getOpenState(date = new Date()): OpenState {
  const t = nowInRomania(date);
  const { open, close } = business.hours;
  const pad = (n: number) => `${String(n).padStart(2, "0")}:00`;
  if (t >= open && t < close) {
    const minsLeft = Math.round((close - t) * 60);
    return {
      open: true,
      label: "Deschis acum",
      detail: minsLeft <= 45 ? `mai ai ${minsLeft} min să suni` : `până la ${pad(close)}`,
    };
  }
  return { open: false, label: "Închis acum", detail: `deschidem la ${pad(open)}` };
}
