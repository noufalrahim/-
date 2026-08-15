import { FormEvent, useState } from "react";
import { Divider } from "./Ornaments";
import { FadeIn } from "./FadeIn";

type Attendance = "attending" | "not-attending" | "";

export function Rsvp() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance>("");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="section">
      <FadeIn>
        <p className="section-kicker">RSVP</p>
        <h2 className="section-title">Kindly respond</h2>
        <Divider />
        <p className="mx-auto mt-6 max-w-lg text-center font-serif text-base leading-relaxed text-charcoal/70">
          We would be honoured to know whether you are able to join us. Please
          respond at your earliest convenience.
        </p>
      </FadeIn>
      <FadeIn delay={100}>
        {submitted ? (
          <div className="rsvp-thanks">
            <p className="font-arabic text-2xl text-emerald" dir="rtl">
              جزاكم الله خيراً
            </p>
            <p className="mt-4 font-serif text-lg text-charcoal/80">
              Thank you, {name || "dear guest"}. Your response has been received
              with gratitude.
            </p>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={onSubmit}>
            <label>
              <span>Name</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
            </label>
            <fieldset>
              <legend>Attendance</legend>
              <label className="choice">
                <input
                  type="radio"
                  name="attendance"
                  required
                  checked={attendance === "attending"}
                  onChange={() => setAttendance("attending")}
                />
                <span>With pleasure, I will attend</span>
              </label>
              <label className="choice">
                <input
                  type="radio"
                  name="attendance"
                  checked={attendance === "not-attending"}
                  onChange={() => setAttendance("not-attending")}
                />
                <span>Regretfully, I am unable to attend</span>
              </label>
            </fieldset>
            <label>
              <span>Number of guests</span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                {["1", "2", "3", "4", "5"].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Message (optional)</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="A short dua or note"
              />
            </label>
            <button type="submit" className="btn-gold">
              Send Response
            </button>
          </form>
        )}
      </FadeIn>
    </section>
  );
}
