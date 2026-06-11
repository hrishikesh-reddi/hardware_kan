import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const defenceSectors = [
  {
    title: "Indian Navy",
    subtitle: "Submarine & Surface Vessels",
    image: "https://www.ssrubbers.com/images/navy.jpg",
    items: [
      "Anti-Vibration & Shock Systems",
      "Submarine Propulsion Systems",
      "Marine Grade Sealing Elements",
      "Cutless Rubber Bearings for Pumps",
    ]
  },
  {
    title: "Aeronautics & Missiles",
    subtitle: "Aircraft, Helicopters & DRDO",
    image: "https://www.ssrubbers.com/images/aeron.jpg",
    items: [
      "Anti-Vibration & Shock Systems",
      "Missile Propulsion Seals",
      "Precision Sealing Elements",
      "Polymer Parts for Army Aircrafts & Helicopters",
    ]
  },
  {
    title: "War Tankers & Army",
    subtitle: "Ground Forces & Armoured Vehicles",
    image: "https://www.ssrubbers.com/images/war.jpg",
    items: [
      "Heavy Sealing Elements",
      "Rotary Elements",
      "Anti-Vibration & Shock Systems",
      "Solid Tyres & Roadwheels",
    ]
  }
];

const industrialSectors = [
  {
    title: "Thermal Power Plants",
    subtitle: "Coal Based & Combined Cycle",
    image: "https://www.ssrubbers.com/images/power-plant.jpg",
    items: ["Turbines", "Boilers", "Coal Pulverisers", "Heavy Duty Pumps"]
  },
  {
    title: "Hydro Power",
    subtitle: "River & Dam Installations",
    image: "https://www.ssrubbers.com/images/hydro-power.jpg",
    items: ["Hydro Turbines", "Water Gates", "Pump Bearings"]
  },
  {
    title: "Wind Energy",
    subtitle: "Onshore Wind Farms",
    image: "https://www.ssrubbers.com/images/windmills.jpg",
    items: ["Gear Box Seals", "Main Bearing Rotary Seals", "Nacelle Components"]
  },
  {
    title: "Aluminium & Steel",
    subtitle: "Processing & Captive Power",
    image: "https://www.ssrubbers.com/images/steel-aluminium.jpg",
    items: [
      "Rubber Parts for Processing Equipment",
      "Captive Power Plant Components",
      "High-Temperature Seal Compounds"
    ]
  },
  {
    title: "Cement Industry",
    subtitle: "Roller Mills & Kilns",
    image: "https://www.ssrubbers.com/images/cement-industry.jpg",
    items: [
      "Vertical & Horizontal Roller Mills",
      "Other Processing Equipment",
      "Abrasion-Resistant Formulations"
    ]
  }
];

function SectorCard({ sector, index }: { sector: typeof defenceSectors[0]; index: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeIn}
      transition={{ delay: index * 0.08 }}
      className="group bg-card border border-border overflow-hidden flex flex-col"
      data-testid={`card-sector-${index}`}
    >
      <div className="relative h-52 overflow-hidden bg-muted">
        <img
          src={sector.image}
          alt={sector.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=800&auto=format&fit=crop";
          }}
        />
        <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/25 transition-colors duration-500" />
        <div className="absolute bottom-4 left-5 right-5 z-10">
          <p className="text-xs font-mono font-bold text-primary/90 uppercase tracking-widest mb-1">
            {sector.subtitle}
          </p>
          <h3 className="text-xl font-bold text-white">{sector.title}</h3>
        </div>
      </div>
      <div className="p-6 flex-1">
        <ul className="space-y-2">
          {sector.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <div className="flex flex-col w-full pb-24">
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(https://www.ssrubbers.com/images/navy.jpg)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/80 to-foreground/60" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl">
            <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-4">
              Markets & Applications
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Markets We Serve
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              S.S. Rubbers supplies specialised elastomeric and polymer components to India's
              defence forces and energy infrastructure — sectors that demand documented traceability
              and zero tolerance for component failure.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mb-12"
          >
            <div className="flex items-end justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-2">
                  Strategic Sector
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Defence Services</h2>
              </div>
            </div>
            <p className="text-muted-foreground max-w-3xl">
              Approved vendor for DRDO and Armed Forces programmes. Components are manufactured to
              relevant defence specifications and undergo batch traceability from raw material to
              final despatch.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {defenceSectors.map((sector, i) => (
              <SectorCard key={sector.title} sector={sector} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mb-12"
          >
            <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-2">
              Industrial Sector
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Industrial Markets
            </h2>
            <p className="text-muted-foreground max-w-3xl">
              From thermal power plant turbines to cement roller mills, S.S. Rubbers' polymer
              solutions are rated for continuous high-load, high-temperature operation across India's
              core manufacturing and energy sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industrialSectors.map((sector, i) => (
              <SectorCard key={sector.title} sector={sector} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Application not listed? Talk to our team.
            </h2>
            <p className="text-muted-foreground mb-8">
              We regularly work on custom polymer formulations for new applications. Send us your
              specification and we'll advise on feasibility.
            </p>
            <Button asChild size="lg" className="rounded-sm font-semibold" data-testid="button-contact-cta">
              <Link href="/contact">Send Technical Enquiry</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
