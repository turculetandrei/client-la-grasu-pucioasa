/** Visible flag for facts the owner must confirm or supply. Hidden with ?curat=1. */
export function Confirm({ children = "de confirmat" }: { children?: React.ReactNode }) {
  return (
    <span className="ph-tag" title="De confirmat cu proprietarul înainte de lansare">
      {children}
    </span>
  );
}

export function Placeholder({ children = "placeholder" }: { children?: React.ReactNode }) {
  return (
    <span className="ph-tag" title="De primit de la proprietar">
      {children}
    </span>
  );
}
