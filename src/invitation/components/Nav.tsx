import { useEffect, useState } from "react";

const links = [
  { href: "#welcome", label: "Welcome" },
  { href: "#couple", label: "The Couple" },
  { href: "#details", label: "Details" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#rsvp", label: "RSVP" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#top" className="font-arabic text-xl leading-none text-emerald">
        أ · ي
      </a>
      <nav className="hidden gap-7 md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="nav-link">
            {link.label}
          </a>
        ))}
      </nav>
      <a href="#rsvp" className="nav-link md:hidden">
        RSVP
      </a>
    </header>
  );
}
