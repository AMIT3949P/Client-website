import { useState, useEffect } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Courses", href: "#courses" },
  { label: "Schedule", href: "#schedule" },
  { label: "Fees", href: "#fees" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] h-[68px] flex items-center justify-between px-[5%] backdrop-blur-[20px] border-b transition-colors duration-300 ${
        scrolled ? "bg-background/90" : "bg-background/85"
      }`}
      style={{ borderBottomColor: "hsl(174 100% 50% / 0.15)" }}
    >
      <a href="#" className="font-display text-xl font-black tracking-[2px] text-foreground no-underline">
        NEXT<span className="text-primary" style={{ textShadow: "var(--glow-cyan)" }}>GENIE</span>
      </a>

      <ul className="hidden md:flex gap-7 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="text-muted-foreground no-underline text-[0.85rem] font-semibold tracking-[1.5px] uppercase transition-colors duration-300 hover:text-primary"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="hidden md:inline-block border border-primary text-primary px-5 py-2 rounded font-body text-[0.85rem] font-bold tracking-[2px] uppercase transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
        style={{ boxShadow: "0 0 15px hsl(174 100% 50% / 0.2)" }}
      >
        Enroll Now
      </a>

      {/* Mobile menu toggle */}
      <button
        className="md:hidden text-primary text-2xl bg-transparent border-none cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div className="absolute top-[68px] left-0 right-0 bg-background/95 backdrop-blur-xl border-b p-6 flex flex-col gap-4 md:hidden"
          style={{ borderBottomColor: "hsl(174 100% 50% / 0.15)" }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-muted-foreground no-underline text-sm font-semibold tracking-[1.5px] uppercase hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}
            className="border border-primary text-primary px-5 py-2 rounded text-sm font-bold tracking-[2px] uppercase text-center hover:bg-primary hover:text-primary-foreground">
            Enroll Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
