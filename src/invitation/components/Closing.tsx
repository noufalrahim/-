import { wedding } from "../data";
import { Divider } from "./Ornaments";
import { FadeIn } from "./FadeIn";

export function Closing() {
  return (
    <footer className="closing">
      <div className="pattern-layer pattern-layer-soft" aria-hidden="true" />
      <FadeIn>
        <p
          className="mx-auto max-w-2xl text-center font-arabic text-2xl leading-[2] text-ivory sm:text-3xl"
          dir="rtl"
        >
          بارك الله لكما وبارك عليكما وجمع بينكما في خير
        </p>
        <p className="mx-auto mt-6 max-w-md text-center font-serif text-sm italic leading-relaxed text-ivory/70">
          May Allah bless you both, shower His blessings upon you, and unite you
          in goodness.
        </p>
        <Divider />
        <p className="mt-2 text-center font-serif text-lg text-ivory/85">
          With love and duas, {wedding.families}
        </p>
      </FadeIn>
    </footer>
  );
}
