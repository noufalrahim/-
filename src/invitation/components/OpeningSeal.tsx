import { useEffect, useState } from "react";
import { Divider } from "./Ornaments";

export function OpeningSeal() {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reveal = window.setTimeout(() => setOpen(true), 1400);
    const hide = window.setTimeout(() => setGone(true), 2400);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(hide);
    };
  }, []);

  if (gone) {
    return null;
  }

  return (
    <div
      className={`opening-seal ${open ? "is-open" : ""}`}
      aria-hidden={open}
    >
      <div className="opening-seal-inner">
        <p className="font-arabic text-2xl text-emerald sm:text-3xl" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <Divider />
        <p className="font-display text-[0.68rem] uppercase tracking-[0.42em] text-gold">
          An invitation
        </p>
      </div>
    </div>
  );
}
