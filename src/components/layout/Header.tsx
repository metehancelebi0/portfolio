"use client";
import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 z-40 w-full transition-all duration-300 ${scrolled ? "border-b border-border bg-background/90 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container flex h-20 items-center justify-between px-5">
        <a href="/" className="flex items-center gap-3" aria-label="Metehan Çelebi home">
          <span className="pixel-mark grid h-10 w-10 place-items-center border border-primary/50 bg-primary/10 font-mono text-base font-bold text-primary" aria-hidden="true">&gt;_</span>
          <span className="hidden text-sm font-semibold text-white sm:block">Metehan Çelebi</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-white/70 transition-colors hover:text-primary">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="https://github.com/metehancelebi0" target="_blank" rel="noreferrer" className="hidden rounded-full border border-primary/50 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex">
          GitHub
        </a>
        <button type="button" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-lg border border-border text-white lg:hidden" aria-label="Toggle navigation">
          <span className="text-xl">{open ? "×" : "☰"}</span>
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-5 lg:hidden">
          <div className="container flex flex-col gap-4">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-base font-medium text-white/80">
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
