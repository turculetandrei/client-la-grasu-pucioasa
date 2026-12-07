import { business } from "@/lib/data";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="bg-jar pb-28 text-box md:pb-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 pt-14 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <Wordmark />
          <p className="mt-6 max-w-sm font-display text-3xl leading-tight">
            Cutia goală o arunci tu. <span className="text-cascaval">Restul ne privește.</span>
          </p>
        </div>
        <div className="space-y-1 text-sm text-box/70 md:text-right">
          <p>
            {business.address}, {business.postal}
          </p>
          <p>
            <a href={business.phoneHref} className="font-semibold text-box underline underline-offset-4">
              {business.phoneDisplay}
            </a>{" "}
            · zilnic {business.hours.open}–{business.hours.close}
          </p>
          <p className="pt-4 text-xs text-box/50">
            Demo de prezentare, neoficial. Fotografiile sunt ale clienților, de pe Google Maps, folosite provizoriu.
          </p>
        </div>
      </div>
    </footer>
  );
}
