import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { QMark } from "./QMark";

const links = [
  { href: "#about", label: "A Casa" },
  { href: "#philosophy", label: "Filosofia" },
  { href: "#models", label: "Modelos" },
  { href: "#projects", label: "Oportunidades" },
  { href: "#process", label: "Processo" },
  { href: "#contact", label: "Contato" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-obsidian/85 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-4 group">
          <QMark className="text-champagne transition-transform duration-500 group-hover:rotate-[-2deg]" size={26} />
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl tracking-[0.35em] text-pearl">QUANTCO</span>
            <span className="text-[0.6rem] tracking-[0.4em] text-champagne">INC.</span>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-[0.72rem] uppercase tracking-[0.28em] text-pearl/70 hover:text-pearl transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-champagne hover:text-stone transition-colors"
        >
          <span>Acesso Investidor</span>
          <span className="w-6 h-[1px] bg-current" />
        </a>
      </div>
    </motion.header>
  );
}
