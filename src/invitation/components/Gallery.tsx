import { wedding } from "../data";
import { Divider } from "./Ornaments";
import { FadeIn } from "./FadeIn";

export function Gallery() {
  return (
    <section id="gallery" className="section section-muted">
      <FadeIn>
        <p className="section-kicker">Gallery</p>
        <h2 className="section-title">Quiet impressions</h2>
        <Divider />
      </FadeIn>
      <div className="gallery-grid">
        {wedding.gallery.map((item, index) => (
          <FadeIn key={item.src} delay={index * 70} className={item.className}>
            <figure className="gallery-frame">
              <img src={item.src} alt={item.alt} />
            </figure>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
