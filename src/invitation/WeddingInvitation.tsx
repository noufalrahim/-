import { useEffect } from "react";
import { Nav } from "./components/Nav";
import { OpeningSeal } from "./components/OpeningSeal";
import { Hero } from "./components/Hero";
import { Welcome, Verse, Couple } from "./components/Welcome";
import { Details, Events } from "./components/Details";
import { Countdown } from "./components/Countdown";
import { Gallery } from "./components/Gallery";
import { Rsvp } from "./components/Rsvp";
import { Closing } from "./components/Closing";
import "./invitation.css";

export function WeddingInvitation() {
  useEffect(() => {
    const onScroll = () => {
      const offset = window.scrollY * 0.08;
      document.documentElement.style.setProperty(
        "--pattern-shift",
        `${offset}px`,
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="invitation">
      <OpeningSeal />
      <Nav />
      <Hero />
      <Welcome />
      <Verse />
      <Couple />
      <Details />
      <Events />
      <Countdown />
      <Gallery />
      <Rsvp />
      <Closing />
    </div>
  );
}
