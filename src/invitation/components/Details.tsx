import { wedding } from "../data";
import { Divider } from "./Ornaments";
import { FadeIn } from "./FadeIn";

export function Details() {
  const { date, venue } = wedding;

  return (
    <section id="details" className="section">
      <FadeIn>
        <p className="section-kicker">Wedding Details</p>
        <h2 className="section-title">When & where</h2>
        <Divider />
      </FadeIn>
      <FadeIn delay={80}>
        <dl className="details-list">
          <div>
            <dt>Date</dt>
            <dd>{date.display}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{date.dayTime}</dd>
          </div>
          <div>
            <dt>Venue</dt>
            <dd>{venue.name}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>
              {venue.location}
              <span className="mt-1 block text-[0.95rem] font-normal text-charcoal/60">
                {venue.address}
              </span>
            </dd>
          </div>
        </dl>
        <div className="mt-12 text-center">
          <a
            className="btn-gold"
            href={venue.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            View Location
          </a>
        </div>
      </FadeIn>
    </section>
  );
}

export function Events() {
  return (
    <section id="events" className="section section-muted">
      <FadeIn>
        <p className="section-kicker">Events</p>
        <h2 className="section-title">A blessed programme</h2>
        <Divider />
      </FadeIn>
      <ol className="event-timeline">
        {wedding.events.map((event, index) => (
          <FadeIn key={event.title} delay={index * 90}>
            <li className="event-card">
              <p className="font-arabic text-2xl text-emerald" dir="rtl">
                {event.arabic}
              </p>
              <h3 className="mt-2 font-display text-lg tracking-[0.16em] text-charcoal">
                {event.title}
              </h3>
              <p className="mt-4 font-serif text-base text-charcoal/80">
                {event.date}
              </p>
              <p className="font-serif text-base text-charcoal/70">{event.time}</p>
              <p className="mt-2 font-serif italic text-charcoal/65">
                {event.place}
              </p>
              <p className="mt-5 font-serif text-sm leading-relaxed text-charcoal/60">
                {event.note}
              </p>
            </li>
          </FadeIn>
        ))}
      </ol>
    </section>
  );
}
