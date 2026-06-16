import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import { QMark } from "@/components/QMark";
import heroTower from "@/assets/hero-tower.jpg";
import aboutInterior from "@/assets/about-interior.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img
          src={heroTower}
          alt="Torre arquitetônica no litoral de Santa Catarina ao entardecer"
          width={1920}
          height={1280}
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/40 to-obsidian" />
        <div className="absolute inset-0 architectural-grid opacity-40" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      <SiteNav />

      <motion.div
        style={{ opacity }}
        className="relative mx-auto max-w-[1400px] px-6 md:px-12 pt-44 md:pt-56 pb-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="eyebrow"
        >
          Real Estate Institucional · Litoral de Santa Catarina
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-10 font-serif text-pearl text-[clamp(3rem,8vw,9rem)] leading-[0.95] tracking-[-0.02em] text-balance max-w-[16ch]"
        >
          Inteligência. Estrutura.
          <span className="block italic text-champagne/95">Patrimônio.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.0 }}
          className="mt-12 max-w-xl text-pearl/70 text-base md:text-lg leading-relaxed"
        >
          Estruturamos oportunidades de alto valor no litoral de Santa Catarina para investidores
          que pensam em décadas — onde arquitetura, capital e design inteligente convergem.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.25 }}
          className="mt-16 flex flex-col sm:flex-row gap-5"
        >
          <a href="#projects" className="group inline-flex items-center justify-between gap-8 px-8 py-5 bg-champagne text-obsidian text-[0.72rem] uppercase tracking-[0.32em] hover:bg-stone transition-colors duration-500">
            Ver Oportunidades
            <span className="w-6 h-[1px] bg-obsidian transition-all duration-500 group-hover:w-10" />
          </a>
          <a href="#contact" className="group inline-flex items-center justify-between gap-8 px-8 py-5 border border-pearl/25 text-pearl text-[0.72rem] uppercase tracking-[0.32em] hover:border-champagne hover:text-champagne transition-colors duration-500">
            Apresentação Institucional
            <span className="w-6 h-[1px] bg-current transition-all duration-500 group-hover:w-10" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1.2 }}
        className="absolute bottom-10 inset-x-0 mx-auto max-w-[1400px] px-6 md:px-12 flex items-end justify-between text-[0.65rem] tracking-[0.35em] uppercase text-pearl/45"
      >
        <span>N° 001 / Quantco House</span>
        <span className="hidden md:block">Role · Descubra</span>
        <span>Balneário Camboriú · Florianópolis · Itapema</span>
      </motion.div>
    </section>
  );
}

function MarqueeStrip() {
  const items = [
    "Capital Institucional",
    "Precisão Arquitetônica",
    "Visão de Longo Prazo",
    "Liquidez Tokenizada",
    "Estruturas Privadas",
    "Smart Living",
    "Litoral de Santa Catarina",
  ];
  return (
    <div className="border-y border-border bg-carbon/60 overflow-hidden">
      <div className="flex gap-16 py-6 whitespace-nowrap animate-[marquee_42s_linear_infinite]">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="eyebrow text-pearl/55 flex items-center gap-16">
            {t}
            <span className="w-1 h-1 bg-champagne rounded-full" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee {from{transform:translateX(0)}to{transform:translateX(-33.33%)}}`}</style>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 grid grid-cols-12 gap-8 md:gap-16">
        <Reveal className="col-span-12 md:col-span-5 md:sticky md:top-32 self-start">
          <p className="eyebrow">— A Casa</p>
          <h2 className="mt-8 font-serif text-pearl text-5xl md:text-7xl leading-[1.02] tracking-[-0.02em]">
            Uma casa de <span className="italic text-champagne">investimento</span> e desenvolvimento de nova geração.
          </h2>
        </Reveal>

        <div className="col-span-12 md:col-span-6 md:col-start-7 space-y-12">
          <Reveal delay={0.1}>
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={aboutInterior}
                alt="Interior editorial de uma residência Quantco"
                loading="lazy"
                width={1080}
                height={1350}
                className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-pearl/75 text-lg md:text-xl leading-[1.7] max-w-[52ch] font-light">
              A QUANTCO é uma plataforma de investimento e desenvolvimento imobiliário de
              nova geração, construída em torno de inovação, liquidez, design e crescimento
              inteligente. Operamos na interseção entre estruturação de capital e autoria
              arquitetônica — selecionando, moldando e administrando ativos no litoral de
              Santa Catarina que atravessam ciclos.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-10 pt-8 border-t border-border">
              {[
                ["R$ 2,8B", "Ativos sob estruturação"],
                ["31", "Mandatos ativos de investidores"],
                ["12 anos", "Horizonte médio do ativo"],
                ["7", "Praias estratégicas em SC"],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <div className="font-serif text-3xl md:text-4xl text-pearl">{k}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.28em] text-pearl/45">{v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const pillars = [
    { n: "01", t: "Precisão", d: "Cada estrutura nasce de uma análise disciplinada, rigor arquitetônico e uma visão racional do risco." },
    { n: "02", t: "Escassez", d: "Buscamos ativos e localizações cuja raridade intrínseca compõe valor por décadas — nunca volume por volume." },
    { n: "03", t: "Visão de Longo Prazo", d: "O capital é paciente. As estruturas são duráveis. Os retornos se medem em ciclos, não em trimestres." },
  ];
  return (
    <section id="philosophy" className="relative py-32 md:py-48 border-t border-border bg-carbon/60">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">— Filosofia</p>
          <h2 className="mt-8 font-serif text-pearl text-5xl md:text-7xl leading-[1.02]">
            Três princípios. <span className="italic text-champagne">Uma disciplina.</span>
          </h2>
        </Reveal>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {pillars.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <article className="group relative bg-obsidian h-full p-10 md:p-14 transition-colors duration-700 hover:bg-carbon/70 cursor-default">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-champagne/70 text-xl">{p.n}</span>
                  <span className="w-8 h-[1px] bg-champagne transition-all duration-500 group-hover:w-20" />
                </div>
                <h3 className="mt-16 font-serif text-pearl text-5xl md:text-6xl leading-none">
                  {p.t}
                </h3>
                <p className="mt-10 text-pearl/65 leading-[1.75] max-w-sm">{p.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Models() {
  const models = [
    { t: "Smart Living", d: "Residências integradas por tecnologia, projetadas para resiliência, conforto e eficiência operacional.", tag: "Residencial" },
    { t: "Build-to-Rent", d: "Empreendimentos de locação institucional, desenhados para renda estável de longo horizonte.", tag: "Renda" },
    { t: "Co-Living", d: "Comunidades urbanas curadas para uma geração que valoriza design, mobilidade e proximidade significativa.", tag: "Urbano" },
    { t: "Ativos Tokenizados", d: "Acesso fracionado a imóveis premium do litoral catarinense por estruturas digitais reguladas e transparentes.", tag: "Liquidez" },
    { t: "Estruturas Privadas", d: "Veículos sob medida para single-family offices, fundações e co-investidores alinhados.", tag: "Sob Medida" },
  ];
  return (
    <section id="models" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <Reveal>
            <p className="eyebrow">— Modelos de Investimento</p>
            <h2 className="mt-8 font-serif text-pearl text-5xl md:text-7xl leading-[1.02] max-w-3xl">
              Cinco veículos. <span className="italic text-champagne">Uma convicção.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-pearl/60 leading-relaxed">
              Cada estrutura é projetada para um mandato distinto — do capital paciente à
              liquidez programada — dentro de uma única filosofia coerente da casa.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-px bg-border">
          {models.map((m, i) => {
            const span =
              i === 0 ? "md:col-span-7" :
              i === 1 ? "md:col-span-5" :
              i === 2 ? "md:col-span-5" :
              i === 3 ? "md:col-span-4" : "md:col-span-3";
            return (
              <Reveal key={m.t} delay={i * 0.05} className={`col-span-12 ${span}`}>
                <article className="group bg-obsidian h-full p-10 md:p-14 min-h-[340px] flex flex-col justify-between transition-colors duration-700 hover:bg-carbon/80 cursor-default">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.65rem] uppercase tracking-[0.32em] text-champagne/80">
                      {String(i + 1).padStart(2, "0")} · {m.tag}
                    </span>
                    <span className="w-8 h-[1px] bg-champagne transition-all duration-500 group-hover:w-16" />
                  </div>
                  <div className="mt-16">
                    <h3 className="font-serif text-pearl text-4xl md:text-5xl leading-[1.05]">{m.t}</h3>
                    <p className="mt-6 text-pearl/60 leading-[1.75] max-w-md">{m.d}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Differential() {
  const items = [
    ["Transparência", "Visibilidade estrutural completa para parceiros alinhados."],
    ["Inteligência Tecnológica", "Sourcing, modelagem e operação de ativos baseados em dados."],
    ["Liquidez Estratégica", "Saídas projetadas e acesso tokenizado quando apropriado."],
    ["Parcerias Premium", "Arquitetos, operadores e aliados de capital da mais alta ordem."],
    ["Qualidade Arquitetônica", "Projetos autorais que sobrevivem à tendência e ao ciclo."],
  ];
  return (
    <section className="relative py-32 md:py-48 border-t border-border bg-carbon/70">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow">— Diferencial</p>
          <h2 className="mt-8 font-serif text-pearl text-5xl md:text-8xl leading-[1.0] max-w-5xl">
            O que separa uma <span className="italic text-champagne">casa</span> de uma firma.
          </h2>
        </Reveal>
        <div className="mt-24 divide-y divide-border border-y border-border">
          {items.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05}>
              <div className="group grid grid-cols-12 gap-6 py-10 md:py-12 transition-colors duration-500 hover:bg-obsidian/60 px-2">
                <div className="col-span-1 font-serif text-champagne/60 text-lg pt-3">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="col-span-11 md:col-span-5 font-serif text-pearl text-3xl md:text-5xl leading-[1.05] transition-transform duration-700 group-hover:translate-x-3">
                  {t}
                </h3>
                <p className="col-span-12 md:col-span-6 text-pearl/60 leading-[1.8] md:pt-4 max-w-lg">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    { img: project1, name: "Aether Tower", loc: "Balneário Camboriú · Barra Sul", year: "2026", type: "Smart Living" },
    { img: project2, name: "Maison Jurerê", loc: "Florianópolis · Jurerê Internacional", year: "2027", type: "Residência Privada" },
    { img: project3, name: "Onyx Meia Praia", loc: "Itapema · Meia Praia", year: "2028", type: "Build-to-Rent" },
  ];
  return (
    <section id="projects" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <Reveal>
            <p className="eyebrow">— Oportunidades em Estruturação</p>
            <h2 className="mt-8 font-serif text-pearl text-5xl md:text-7xl leading-[1.02] max-w-3xl">
              Obras selecionadas no <span className="italic text-champagne">litoral catarinense.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="#contact" className="link-underline text-[0.72rem] uppercase tracking-[0.3em] text-champagne">Ver Portfólio Completo</a>
          </Reveal>
        </div>
        <div className="mt-20 space-y-32 md:space-y-48">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05}>
              <article className={`grid grid-cols-12 gap-6 md:gap-12 items-end ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                <div className="col-span-12 md:col-span-8 [direction:ltr]">
                  <div className="relative overflow-hidden aspect-[16/10] group">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                  </div>
                </div>
                <div className="col-span-12 md:col-span-4 [direction:ltr]">
                  <div className="flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.3em] text-champagne/80">
                    <span>N° {String(i + 1).padStart(2, "0")}</span>
                    <span className="w-8 h-[1px] bg-champagne" />
                    <span>{p.type}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-pearl text-4xl md:text-5xl leading-[1.05]">{p.name}</h3>
                  <dl className="mt-8 space-y-4 text-sm">
                    <div className="flex justify-between border-b border-border pb-3">
                      <dt className="text-pearl/45 uppercase tracking-[0.22em] text-xs">Localização</dt>
                      <dd className="text-pearl/85 text-right">{p.loc}</dd>
                    </div>
                    <div className="flex justify-between border-b border-border pb-3">
                      <dt className="text-pearl/45 uppercase tracking-[0.22em] text-xs">Entrega</dt>
                      <dd className="text-pearl/85">{p.year}</dd>
                    </div>
                    <div className="flex justify-between border-b border-border pb-3">
                      <dt className="text-pearl/45 uppercase tracking-[0.22em] text-xs">Status</dt>
                      <dd className="text-champagne">Em Estruturação</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["01", "Seleção da Oportunidade", "Sourcing de ativos no litoral de Santa Catarina que atendam aos nossos padrões de localização, escassez e integridade estrutural."],
    ["02", "Estruturação", "Engenharia de capital, governança e arquitetura jurídica alinhadas aos mandatos dos investidores."],
    ["03", "Aquisição", "Execução disciplinada e preço de entrada que protege o valor."],
    ["04", "Desenvolvimento", "Autoria arquitetônica, excelência operacional e fidelidade ao projeto até a entrega."],
    ["05", "Saída & Valorização", "Gestão paciente até o momento ideal de liquidez e valor realizado."],
  ];
  return (
    <section id="process" className="relative py-32 md:py-48 border-t border-border bg-carbon/70">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">— Experiência do Investidor</p>
          <h2 className="mt-8 font-serif text-pearl text-5xl md:text-7xl leading-[1.02]">
            Da convicção <span className="italic text-champagne">ao valor realizado.</span>
          </h2>
        </Reveal>

        <ol className="mt-24 relative">
          <div className="absolute left-0 md:left-[12%] top-0 bottom-0 w-px bg-border" />
          {steps.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.05}>
              <li className="relative grid grid-cols-12 gap-6 py-10 md:py-14 group">
                <div className="col-span-12 md:col-span-2 pl-6 md:pl-0">
                  <div className="absolute left-0 md:left-[12%] -translate-x-1/2 top-12 w-2 h-2 bg-champagne transition-all duration-500 group-hover:scale-150" />
                  <span className="font-serif text-champagne/70 text-2xl">{n}</span>
                </div>
                <h3 className="col-span-12 md:col-span-5 font-serif text-pearl text-3xl md:text-4xl leading-[1.1] pl-6 md:pl-0">{t}</h3>
                <p className="col-span-12 md:col-span-5 text-pearl/60 leading-[1.8] pl-6 md:pl-0 max-w-md">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="relative py-44 md:py-64 overflow-hidden">
      <div className="absolute inset-0 architectural-grid opacity-25 -z-10" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow text-center">— Manifesto</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-16 font-serif text-pearl text-center text-[clamp(2rem,5.4vw,5.6rem)] leading-[1.1] tracking-[-0.02em] max-w-6xl mx-auto text-balance">
            Não construímos para especular.
            <span className="block italic text-champagne mt-4">
              Estruturamos ativos para durar, valorizar
            </span>
            <span className="block">e liderar o futuro do morar inteligente no litoral de SC.</span>
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-24 flex justify-center">
            <div className="flex items-center gap-6 text-[0.7rem] uppercase tracking-[0.4em] text-champagne/80">
              <span className="w-12 h-[1px] bg-champagne" />
              QUANTCO INC.
              <span className="w-12 h-[1px] bg-champagne" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="contact" className="relative py-32 md:py-48 border-t border-border bg-carbon/80">
      <div className="absolute inset-0 architectural-grid opacity-30 -z-10" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 md:gap-16 items-end">
          <Reveal className="col-span-12 md:col-span-8">
            <p className="eyebrow">— Convite</p>
            <h2 className="mt-8 font-serif text-pearl text-5xl md:text-7xl lg:text-8xl leading-[1.0] tracking-[-0.02em] text-balance">
              O futuro do investimento imobiliário premium
              <span className="block italic text-champagne mt-3">já está sendo estruturado.</span>
            </h2>
          </Reveal>
          <Reveal className="col-span-12 md:col-span-4" delay={0.1}>
            <p className="text-pearl/65 leading-[1.8] max-w-sm">
              O acesso é por indicação. Trabalhamos com um círculo restrito de investidores
              alinhados, family offices e parceiros institucionais.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-20 flex flex-col sm:flex-row gap-5">
            <a href="mailto:capital@quantco.inc" className="group inline-flex items-center justify-between gap-8 px-10 py-6 bg-champagne text-obsidian text-[0.72rem] uppercase tracking-[0.32em] hover:bg-stone transition-colors duration-500">
              Tornar-se Investidor
              <span className="w-6 h-[1px] bg-obsidian transition-all duration-500 group-hover:w-12" />
            </a>
            <a href="mailto:capital@quantco.inc" className="group inline-flex items-center justify-between gap-8 px-10 py-6 border border-pearl/25 text-pearl text-[0.72rem] uppercase tracking-[0.32em] hover:border-champagne hover:text-champagne transition-colors duration-500">
              Solicitar Apresentação
              <span className="w-6 h-[1px] bg-current transition-all duration-500 group-hover:w-12" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border bg-obsidian">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-16">
        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-4">
              <QMark className="text-champagne" size={24} />
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-xl tracking-[0.35em] text-pearl">QUANTCO</span>
                <span className="text-[0.6rem] tracking-[0.4em] text-champagne">INC.</span>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-pearl/55 text-sm leading-[1.8]">
              Casa de investimento e desenvolvimento imobiliário no litoral de Santa Catarina,
              estruturando patrimônio permanente para capital de longo horizonte.
            </p>
            <p className="mt-6 text-[0.65rem] uppercase tracking-[0.35em] text-champagne/70">
              Inteligência · Estrutura · Patrimônio
            </p>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="eyebrow text-pearl/45">A Casa</p>
            <ul className="mt-6 space-y-3 text-sm text-pearl/70">
              <li><a href="#philosophy" className="link-underline">Filosofia</a></li>
              <li><a href="#models" className="link-underline">Modelos de Investimento</a></li>
              <li><a href="#projects" className="link-underline">Oportunidades</a></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-4">
            <p className="eyebrow text-pearl/45">Escritório de Capital</p>
            <ul className="mt-6 space-y-3 text-sm text-pearl/70">
              <li>capital@quantco.inc</li>
              <li>Balneário Camboriú · Florianópolis · Itapema</li>
              <li>Atendimento por agendamento</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-pearl/40">
          <span>© {new Date().getFullYear()} QUANTCO INC. Todos os direitos reservados.</span>
          <span>Estruturas Precisas · Patrimônio Permanente</span>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="bg-obsidian text-pearl overflow-x-hidden">
      <Hero />
      <MarqueeStrip />
      <About />
      <Philosophy />
      <Models />
      <Differential />
      <Projects />
      <Process />
      <Manifesto />
      <FinalCTA />
      <Footer />
    </main>
  );
}
