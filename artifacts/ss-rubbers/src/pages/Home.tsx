import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Settings, Anchor, Zap, Factory, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">

      {/* ── Hero ── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-foreground text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
          <img
            src="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=2070&auto=format&fit=crop"
            alt="Precision Industrial Manufacturing"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-20 pt-20 pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl space-y-7"
          >
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-widest text-white/90"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              TÜV SÜD · ISO 9001:2015 Certified
            </motion.div>

            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-[4.5rem] font-bold tracking-tight leading-[1.05]"
            >
              Precision Engineered for{" "}
              <span className="text-primary">Critical Environments</span>
            </motion.h1>

            <motion.p variants={fadeIn} className="text-lg text-gray-300 leading-relaxed">
              Since 1998, S.S. Rubbers Pvt. Ltd. has manufactured rotary shaft oil seals,
              elastomeric bearings, and shock mounts for the Indian Navy, DRDO, and major
              power utilities. TÜV SÜD certified quality, every batch.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-wrap gap-4 pt-2">
              <Button
                asChild
                size="lg"
                className="h-12 px-8 rounded-sm font-semibold text-sm"
                data-testid="button-explore-products"
              >
                <Link href="/products">View Product Range</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-8 rounded-sm font-semibold text-sm bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white"
                data-testid="button-contact-hero"
              >
                <Link href="/contact">Request a Quote</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats strip at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-foreground/60 backdrop-blur-sm">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {[
                { value: "25+", label: "Years in Operation" },
                { value: "ISO", label: "9001:2015 · TÜV SÜD" },
                { value: "DRDO", label: "Approved Vendor" },
                { value: "4", label: "Strategic Sectors" },
              ].map((s, i) => (
                <div key={i} className="py-5 px-6 text-white" data-testid={`stat-${i}`}>
                  <div className="text-2xl md:text-3xl font-bold font-mono text-white">{s.value}</div>
                  <div className="text-xs text-white/60 uppercase tracking-wider mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Sectors ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeIn}
            className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-xl">
              <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-3">
                Strategic Sectors
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Serving India's Most Demanding Infrastructure
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary shrink-0"
              data-testid="link-view-all-markets"
            >
              View all markets <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Defence & Aerospace",
                desc: "Anti-vibration systems, propulsion seals, and elastomeric components for the Indian Navy, DRDO missile programmes, Army aircrafts, and war tankers.",
                icon: <ShieldCheck className="w-5 h-5" />,
                img: "https://www.ssrubbers.com/images/navy.jpg",
                href: "/services",
                tag: "Navy · DRDO · Army",
              },
              {
                title: "Power Generation",
                desc: "Fluoro elastomer shaft seals and cutless rubber bearings for thermal turbines, hydro power gates, and wind mill gearboxes.",
                icon: <Zap className="w-5 h-5" />,
                img: "https://www.ssrubbers.com/images/power-plant.jpg",
                href: "/services",
                tag: "Thermal · Hydro · Wind",
              },
              {
                title: "Marine & Heavy Industry",
                desc: "Line shaft bearings and elastomeric bearings for heavy-duty pumps, propulsion systems, cement mills, and steel processing plant equipment.",
                icon: <Anchor className="w-5 h-5" />,
                img: "https://www.ssrubbers.com/images/hydro-power.jpg",
                href: "/services",
                tag: "Marine · Cement · Steel",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.1 }}
                className="group border border-border bg-card overflow-hidden flex flex-col"
                data-testid={`card-sector-${i}`}
              >
                <div className="relative h-56 overflow-hidden bg-muted">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=800&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-foreground/35 group-hover:bg-foreground/20 transition-colors duration-500" />
                  <div className="absolute top-4 left-4 bg-background/90 p-2 rounded-sm text-primary">
                    {item.icon}
                  </div>
                  <div className="absolute bottom-3 right-4 font-mono text-[10px] text-white/70 tracking-wider uppercase">
                    {item.tag}
                  </div>
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-card-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary mt-5 group-hover:gap-2.5 transition-all"
                  >
                    Explore Applications <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products Feature ── */}
      <section className="py-24 bg-muted border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="space-y-8"
            >
              <div>
                <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-3">
                  Core Products
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-5">
                  Manufactured to Exact Tolerance
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Each product is designed around the operating conditions of the application —
                  temperature, pressure, relative motion, and polymer compatibility. S.S. Rubbers
                  manufactures both standard and fully custom configurations to your specification.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    title: "Rotary Shaft Oil Seals",
                    icon: <Settings className="w-4 h-4" />,
                    desc: "Split & solid type in FKM, HNBR, NBR",
                  },
                  {
                    title: "Elastomeric Bearings",
                    icon: <Anchor className="w-4 h-4" />,
                    desc: "Cutless rubber, synthetic alloy, dry-run",
                  },
                  {
                    title: "Shock & Vibration Mounts",
                    icon: <ShieldCheck className="w-4 h-4" />,
                    desc: "Defence-grade, custom configurations",
                  },
                  {
                    title: "Pneumatic Seal Kits",
                    icon: <Factory className="w-4 h-4" />,
                    desc: "Complete assemblies, high-pressure rated",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3.5 items-start">
                    <div className="mt-0.5 bg-background p-2 rounded border border-border text-primary shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button asChild size="lg" className="rounded-sm font-semibold" data-testid="button-product-catalog">
                <Link href="/products">Full Product Catalogue</Link>
              </Button>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="relative h-[520px] w-full"
            >
              <div className="absolute inset-0 bg-primary/8 translate-x-5 translate-y-5 border border-primary/20" />
              <img
                src="https://www.ssrubbers.com/images/a1.jpeg"
                alt="S.S. Rubbers Products"
                className="relative z-10 w-full h-full object-cover border border-border shadow-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1621503378564-9276d337f711?q=80&w=2070&auto=format&fit=crop";
                }}
              />
              <div className="absolute bottom-6 left-[-1.5rem] z-20 bg-background border border-border p-5 shadow-xl max-w-xs">
                <div className="font-mono text-[10px] text-primary font-bold mb-1.5 uppercase tracking-widest">
                  Quality Policy
                </div>
                <p className="text-sm text-foreground leading-snug">
                  Every batch conforms to documented specifications. Traceability from raw
                  material to final inspection.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Why S.S. Rubbers ── */}
      <section className="py-24 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-14 max-w-2xl mx-auto"
          >
            <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-3">
              Why S.S. Rubbers
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What Sets Our Components Apart
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {[
              {
                title: "Material Selection",
                body: "Seal design begins with polymer selection. We work with FKM, HNBR, NBR, and specialised defence-grade blends — matched to temperature, chemical exposure, and dynamic load requirements.",
              },
              {
                title: "In-House R&D",
                body: "Established in 2002, our R&D department supports custom formulation development. We have developed missile sealing components for DRDO and continue to take on specification-driven development projects.",
              },
              {
                title: "Certified Quality System",
                body: "ISO 9001:2015 certified by TÜV SÜD. Quality objectives are reviewed annually. Batch traceability is maintained across all product lines from raw material receipt to despatch.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-8 md:p-10"
                data-testid={`card-why-${i}`}
              >
                <div className="w-8 h-0.5 bg-primary mb-6" />
                <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-foreground text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{ backgroundImage: `url(https://www.ssrubbers.com/images/power-plant.jpg)` }}
        />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-5">
              Have a Specification to Discuss?
            </h2>
            <p className="text-gray-300 mb-10 leading-relaxed text-lg">
              Send us your drawing, material requirement, or application description. We will
              confirm feasibility and turnaround within two working days.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 px-10 rounded-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-cta-contact"
              >
                <Link href="/contact">Send Enquiry</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-10 rounded-sm font-semibold bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white"
                data-testid="button-cta-products"
              >
                <Link href="/products">Browse Products</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
