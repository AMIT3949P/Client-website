const Footer = () => (
  <footer className="relative z-[2] py-10 px-[5%] text-center" style={{ background: "hsl(210 80% 4% / 0.97)", borderTop: "1px solid hsl(174 100% 50% / 0.1)" }}>
    <div className="font-display text-lg font-black mb-1">
      NEXT<span className="text-primary" style={{ textShadow: "var(--glow-cyan)" }}>GENIE</span>
    </div>
    <p className="text-muted-foreground text-[0.82rem]">AI & Robotics Education for the Next Generation</p>
    <p className="text-muted-foreground text-[0.75rem] mt-2">© {new Date().getFullYear()} NextGenie AI Education. All rights reserved.</p>
  </footer>
);

export default Footer;
