import { useEffect, useState } from "react";
import { wedding } from "../data";
import { Divider } from "./Ornaments";
import { FadeIn } from "./FadeIn";

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function remainingUntil(iso: string): Remaining {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

export function Countdown() {
  const [time, setTime] = useState<Remaining>(() =>
    remainingUntil(wedding.date.iso),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(remainingUntil(wedding.date.iso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units: Array<[string, number]> = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds],
  ];

  return (
    <section className="section">
      <FadeIn>
        <p className="section-kicker">Countdown</p>
        <h2 className="section-title">Until we gather</h2>
        <Divider />
        <div className="countdown">
          {units.map(([label, value]) => (
            <div key={label} className="countdown-unit">
              <span className="countdown-value">
                {String(value).padStart(2, "0")}
              </span>
              <span className="countdown-label">{label}</span>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
