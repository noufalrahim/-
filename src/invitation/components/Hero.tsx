import { wedding } from "../data";
import { CornerFrame, Divider } from "./Ornaments";

export function Hero() {
  const { bride, groom, date, venue } = wedding;

  return (
    <section id="top" className="hero">
      <div className="pattern-layer" aria-hidden="true" />
      <div className="hero-card">
        <CornerFrame />
        <p
          className="font-arabic text-[1.65rem] leading-relaxed text-emerald sm:text-3xl md:text-[2.15rem]"
          dir="rtl"
        >
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <Divider />
        <p className="invite-kicker">Together with their families</p>
        <h1 className="couple-names">
          <span className="font-arabic" dir="rtl">
            {bride.arabic}
          </span>
          <span className="ampersand">&</span>
          <span className="font-arabic" dir="rtl">
            {groom.arabic}
          </span>
        </h1>
        <p className="couple-english">
          {bride.english} <span className="mx-2 text-gold">&</span> {groom.english}
        </p>
        <p className="mt-8 max-w-md font-serif text-lg italic leading-relaxed text-charcoal/80 sm:text-xl">
          Request the pleasure of your company at their wedding celebration
        </p>
        <Divider />
        <p className="font-display text-xl tracking-[0.18em] text-emerald sm:text-2xl">
          {date.display}
        </p>
        <p className="mt-3 font-serif text-lg text-charcoal/75">{date.dayTime}</p>
        <p className="mt-2 font-serif text-base text-charcoal/70">
          {venue.name}, {venue.location}
        </p>
      </div>
    </section>
  );
}
