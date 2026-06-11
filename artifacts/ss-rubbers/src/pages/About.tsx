import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, FlaskConical, Settings, Anchor, ShieldCheck, Zap, Plane, Factory } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const milestones = [
  {
    year: "1998",
    label: "Founded",
    icon: <Settings className="w-6 h-6" />,
    domain: "Oil Seals",
    domainColor: "text-sky-400",
    headline: "Established in Pashamylaram",
    desc: "Began manufacturing Fluoro Elastomer (FKM) rotary shaft oil seals and pneumatic seals. Equipped with the formulation and tooling capability to serve industrial customers with precision-grade sealing products.",
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
  },
  {
    year: "2002",
    label: "R&D Established",
    icon: <FlaskConical className="w-6 h-6" />,
    domain: "Defence · DRDO",
    domainColor: "text-amber-400",
    headline: "Defence R&D Division",
    desc: "Set up a dedicated R&D department and entered the defence sector. Developed specialised sealing and polymer components for missile systems under DRDO requirements — marking a transition to India's strategic supply chain.",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
  },
  {
    year: "2008",
    label: "Defence Expansion",
    icon: <ShieldCheck className="w-6 h-6" />,
    domain: "Navy · War Tankers",
    domainColor: "text-red-400",
    headline: "Shock & Vibration Systems",
    desc: "Extended capability to manufacture shock absorbers and vibration mounts for the Indian Navy and Army war tankers. Products designed to survive high-impact, continuous-operation conditions in naval and armoured platforms.",
    img: "https://www.ssrubbers.com/images/navy.jpg",
  },
  {
    year: "2012",
    label: "Marine & Power",
    icon: <Anchor className="w-6 h-6" />,
    domain: "Marine · Power Plants",
    domainColor: "text-teal-400",
    headline: "Elastomeric Bearing Range",
    desc: "Launched a full cutless rubber bearing product line for heavy-duty pump propulsion systems. Adopted by power generation plants, irrigation pumping stations, and marine engineering applications where water-lubricated bearings are required.",
    img: "https://www.ssrubbers.com/images/hydro-power.jpg",
  },
  {
    year: "2014",
    label: "Advanced Bearings",
    icon: <Zap className="w-6 h-6" />,
    domain: "Synthetic · Alloy",
    domainColor: "text-violet-400",
    headline: "Tough Synthetic & Alloy Bearings",
    desc: "Added Tough Synthetic Elastomeric Bearings, Alloy Bearings, Dry-Run Shaft Bearings, and Line Shaft Bearings to the product range. These grades are used where traditional rubber bearings cannot meet the dry-run or high-load requirements.",
    img: "https://www.ssrubbers.com/images/power-plant.jpg",
  },
  {
    year: "2017",
    label: "Aerospace Grade",
    icon: <Plane className="w-6 h-6" />,
    domain: "Aircraft · Helicopters",
    domainColor: "text-orange-400",
    headline: "Polymer Parts for Aerospace",
    desc: "Qualified to manufacture precision polymer components for Army Aircrafts, Military Helicopters, and war tankers — completing the company's full-spectrum defence manufacturing capability across naval, ground, and air platforms.",
    img: "https://www.ssrubbers.com/images/aeron.jpg",
  },
];

const capabilities = [
  {
    title: "Polymer Formulation",
    icon: <FlaskConical className="w-5 h-5 text-primary" />,
    points: [
      "Fluoro Elastomer (FKM / Viton) compounding",
      "HNBR — hydrogenated nitrile for oil resistance",
      "NBR, EPDM, Silicone, and custom blends",
      "Temperature range: −40 °C to +220 °C (FKM grade)",
    ],
  },
  {
    title: "Manufacturing Processes",
    icon: <Factory className="w-5 h-5 text-primary" />,
    points: [
      "Compression and transfer moulding",
      "Injection moulding for precision profiles",
      "Split-type seal fabrication without mandrel",
      "Metal bonded and insert-moulded assemblies",
    ],
  },
  {
    title: "Custom & R&D",
    icon: <Settings className="w-5 h-5 text-primary" />,
    points: [
      "Specification-driven development since 2002",
      "DRDO missile component prototyping",
      "Customer drawing-based tooling",
      "Material qualification documentation",
    ],
  },
  {
    title: "Quality & Traceability",
    icon: <CheckCircle2 className="w-5 h-5 text-primary" />,
    points: [
      "TÜV SÜD ISO 9001:2015 certified",
      "Batch traceability — raw material to despatch",
      "Incoming inspection & dimensional verification",
      "Test certificates available on request",
    ],
  },
];

function MilestoneCard({ m, index }: { m: typeof milestones[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: "easeOut" }}
      className="relative group flex flex-col"
      data-testid={`milestone-${m.year}`}
    >
      {/* Giant year — background watermark */}
      <div
        className="absolute -top-4 -left-2 font-black text-white/[0.04] select-none pointer-events-none leading-none"
        style={{ fontSize: "clamp(5rem, 10vw, 9rem)" }}
        aria-hidden="true"
      >
        {m.year}
      </div>

      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-white/5 shrink-0">
        <img
          src={m.img}
          alt={m.headline}
          className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500 group-hover:scale-105 transition-transform"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1929] via-[#0d1929]/60 to-transparent" />

        {/* Domain tag */}
        <div className="absolute top-3 left-4">
          <span className={`font-mono text-[10px] font-bold uppercase tracking-widest ${m.domainColor}`}>
            {m.domain}
          </span>
        </div>

        {/* Icon circle */}
        <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
          {m.icon}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 pt-5 pb-6 px-1 relative z-10">
        <div className="flex items-baseline gap-3 mb-3">
          <span className="font-mono font-bold text-primary text-2xl">{m.year}</span>
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{m.label}</span>
        </div>
        <h4 className="text-base font-bold text-white mb-2 leading-snug">{m.headline}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">{m.desc}</p>
      </div>

      {/* Bottom accent line */}
      <div className="h-px bg-white/8 mt-auto" />
    </motion.div>
  );
}

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end start"],
  });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="flex flex-col w-full pb-24">

      {/* ── Page Header ── */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1565439390232-a567eddebf15?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-10"
            alt="Factory"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70" />
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl">
            <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-4">
              Company Profile
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              About S.S. Rubbers
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed border-l-4 border-primary pl-6 max-w-2xl">
              25 years of continuous capability expansion — from a single product line in
              Pashamylaram to a TÜV SÜD certified manufacturer trusted by DRDO, the Indian Navy,
              and major power utilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Overview + Quality ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="lg:col-span-3 space-y-6"
            >
              <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest">
                Company Overview
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                A Manufacturer Built on Specification, Not Stock
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  S.S. Rubbers Pvt. Ltd. was established in 1998 in Pashamylaram Industrial Park,
                  Medak District, Telangana. From the outset, the company focused on
                  high-specification polymer manufacturing — rotary shaft oil seals in Fluoro
                  Elastomer for power plants and industrial machinery.
                </p>
                <p>
                  In 2002, the company established a dedicated R&D department and entered the
                  defence sector, supplying sealing components for DRDO missile programmes. This
                  required a different level of material traceability and dimensional tolerance —
                  disciplines that have since been applied across the entire product range.
                </p>
                <p>
                  Today, S.S. Rubbers manufactures across six product categories and supplies to
                  Defence, Power Generation, Marine, Cement, Steel, and Irrigation sectors.
                  Every product is manufactured and inspected under an ISO 9001:2015 quality
                  system, certified by TÜV SÜD.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="lg:col-span-2 space-y-4"
            >
              {/* Cert badge */}
              <div className="bg-foreground text-white p-6 border-l-4 border-primary">
                <div className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-3">
                  Certification
                </div>
                <div className="text-2xl font-bold mb-1">ISO 9001:2015</div>
                <div className="text-sm text-gray-400 mb-4">Quality Management System · TÜV SÜD</div>
                <p className="text-sm text-gray-300 leading-relaxed italic border-l-2 border-primary/50 pl-4">
                  "Committed to produce quality oil seals and rubber moulded products conforming
                  to relevant specifications & standards, with continual improvement in
                  technology and resources."
                </p>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Founded", value: "1998" },
                  { label: "Location", value: "Pashamylaram, Telangana" },
                  { label: "Certification", value: "TÜV SÜD ISO 9001:2015" },
                  { label: "Sectors", value: "Defence, Power, Marine, Industrial" },
                ].map((f, i) => (
                  <div key={i} className="bg-muted border border-border p-4">
                    <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">{f.label}</div>
                    <div className="text-sm font-semibold text-foreground leading-snug">{f.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section ref={timelineRef} className="bg-foreground text-white py-24 relative overflow-hidden">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-3">
                1998 — Present
              </p>
              <h2 className="text-3xl md:text-5xl font-bold">Capability Timeline</h2>
            </div>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              Each milestone represents a new sector entered and a new manufacturing capability
              added — not a change in focus, but an expansion of it.
            </p>
          </motion.div>

          {/* Animated progress bar */}
          <div className="mt-8 mb-12 h-px bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 h-full bg-primary"
              style={{ width: progressWidth }}
            />
            {/* Milestone dots on bar */}
            <div className="absolute inset-0 flex items-center">
              {milestones.map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-primary border-2 border-foreground -translate-y-0.5"
                  style={{ left: `${(i / (milestones.length - 1)) * 100}%`, marginLeft: "-4px" }}
                />
              ))}
            </div>
          </div>

          {/* Milestone grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((m, i) => (
              <MilestoneCard key={m.year} m={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Manufacturing Capabilities ── */}
      <section className="py-24 bg-muted border-b border-border">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="mb-14"
          >
            <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-3">
              Technical Capabilities
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight max-w-xl">
              What We Can Make — and How We Make It
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
              A summary of the materials, processes, and quality infrastructure available at
              S.S. Rubbers. For detailed technical enquiries, contact our engineering team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.08 }}
                className="bg-background border border-border p-8"
                data-testid={`capability-${i}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-primary/10 border border-primary/20">
                    {cap.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{cap.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {cap.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-2xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="text-3xl font-bold mb-4">Partner with a Proven Manufacturer</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Over 25 years supplying to the Indian Navy, DRDO, and industrial customers.
              Send your specification and we will respond within two working days.
            </p>
            <Button asChild size="lg" className="rounded-sm font-semibold" data-testid="button-contact-about">
              <Link href="/contact" className="flex items-center gap-2">
                Get in Touch <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
