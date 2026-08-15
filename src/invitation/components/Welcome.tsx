import { wedding } from "../data";
import { ArabesqueMark, Divider } from "./Ornaments";
import { FadeIn } from "./FadeIn";

export function Welcome() {
  return (
    <section id="welcome" className="section">
      <FadeIn>
        <p className="section-kicker">Welcome</p>
        <h2 className="section-title">With gratitude to Allah</h2>
        <Divider />
        <p className="mx-auto mt-8 max-w-2xl text-center font-serif text-lg leading-[1.9] text-charcoal/80 sm:text-xl">
          By the grace of Allah, the families of {wedding.bride.english.split(" ")[0]}{" "}
          and {wedding.groom.english.split(" ")[0]} invite you to share in a blessed
          occasion. Your presence, duas, and kind wishes mean a great deal as two
          families are joined in faith, dignity, and hope.
        </p>
        <div className="mt-10">
          <ArabesqueMark />
        </div>
      </FadeIn>
    </section>
  );
}

export function Verse() {
  const { verse } = wedding;

  return (
    <section className="verse-section">
      <div className="pattern-layer pattern-layer-soft" aria-hidden="true" />
      <FadeIn>
        <p
          className="mx-auto max-w-3xl text-center font-arabic text-2xl leading-[2.1] text-ivory sm:text-3xl"
          dir="rtl"
        >
          {verse.arabic}
        </p>
        <p className="mx-auto mt-8 max-w-xl text-center font-serif text-base italic leading-relaxed text-ivory/80 sm:text-lg">
          {verse.translation}
        </p>
        <p className="mt-5 text-center font-display text-[0.65rem] uppercase tracking-[0.38em] text-gold">
          {verse.reference}
        </p>
      </FadeIn>
    </section>
  );
}

export function Couple() {
  const { bride, groom } = wedding;

  return (
    <section id="couple" className="section">
      <FadeIn>
        <p className="section-kicker">The Couple</p>
        <h2 className="section-title">Joined in faith</h2>
        <Divider />
      </FadeIn>
      <div className="couple-grid">
        <FadeIn delay={80}>
          <article className="person-card">
            <p className="font-display text-[0.62rem] uppercase tracking-[0.4em] text-gold">
              The Bride
            </p>
            <h3 className="mt-4 font-arabic text-4xl text-emerald" dir="rtl">
              {bride.arabic}
            </h3>
            <p className="mt-2 font-serif text-xl text-charcoal">{bride.english}</p>
            <p className="mt-6 font-serif text-base leading-relaxed text-charcoal/75">
              {bride.introduction}
            </p>
          </article>
        </FadeIn>
        <FadeIn delay={160}>
          <article className="person-card">
            <p className="font-display text-[0.62rem] uppercase tracking-[0.4em] text-gold">
              The Groom
            </p>
            <h3 className="mt-4 font-arabic text-4xl text-emerald" dir="rtl">
              {groom.arabic}
            </h3>
            <p className="mt-2 font-serif text-xl text-charcoal">{groom.english}</p>
            <p className="mt-6 font-serif text-base leading-relaxed text-charcoal/75">
              {groom.introduction}
            </p>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
