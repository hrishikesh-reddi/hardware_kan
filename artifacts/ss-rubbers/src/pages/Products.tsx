import { motion, type Variants } from "framer-motion";
import { CircleDot, Settings, ShieldCheck, Factory, Box, Activity, Wrench } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const products = [
  {
    id: "rotary-seals",
    title: "Rotary Shaft Oil Seals",
    icon: <Settings className="w-6 h-6 text-primary" />,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
    imageFallback: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
    tag: "Core Product",
    types: [
      "Split Oil Seals — single lip",
      "Solid Type — single lip",
      "Metal Claded Oil Seal — single / dual lip",
      "Metal Insert — single / dual lip",
    ],
    materials: "FKM (Fluoro Elastomer), HNBR, Acrylonitrile Butadiene Rubber (NBR)",
    applications:
      "Specialised in fluoro elastomer seals for power generation plants, cement mills, steel plants, and mining equipment. Both split and solid types in single and dual lip configurations.",
    note: "Seal design accounts for temperature, operating pressure, relative motion, and chemical exposure."
  },
  {
    id: "elastomeric-bearings",
    title: "Elastomeric Bearings",
    icon: <CircleDot className="w-6 h-6 text-primary" />,
    image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=800&auto=format&fit=crop",
    imageFallback: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800&auto=format&fit=crop",
    tag: "Marine & Power",
    types: [
      "Cutless Rubber Bearings",
      "Tough Synthetic Elastomeric Bearings",
      "Dry Run Shaft Bearings",
      "Line Shaft Bearings / Alloy Bearings",
    ],
    materials: "Thermoplastic alloys, Synthetic elastomers, Cutless rubber compounds",
    applications:
      "Used in heavy duty pump propulsion systems in boats, ships, naval vessels, and submarines. Also applied in Hydal power plants and irrigation pumping stations.",
    note: "Suitable for water-lubricated and dry-run operating conditions."
  },
  {
    id: "shock-mounts",
    title: "Shock & Vibration Mounts / Dampers",
    icon: <Activity className="w-6 h-6 text-primary" />,
    image: "https://www.ssrubbers.com/images/a1.jpeg",
    imageFallback: "https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=800&auto=format&fit=crop",
    tag: "Defence · Navy · Army",
    types: [
      "Anti-Vibration Mounts",
      "Shock Dampers / Absorbers",
      "Mounts for Naval Vessels",
      "Mounts for Army Aircrafts & Helicopters",
      "War Tanker-grade Configurations",
    ],
    materials: "Specialised defence-grade polymer blends, bonded metal-rubber assemblies",
    applications:
      "Customised for Defence applications: Indian Navy submarines and surface vessels, Army aircrafts, DRDO missile systems, and war tankers. Each configuration is designed to the platform's specific load, frequency, and environmental requirements.",
    note: "Custom configurations available against customer drawing or military specification."
  },
  {
    id: "pneumatic-kits",
    title: "Pneumatic Seal Kits",
    icon: <Factory className="w-6 h-6 text-primary" />,
    image: "https://images.unsplash.com/photo-1565191999001-0b89285ba30a?q=80&w=800&auto=format&fit=crop",
    imageFallback: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=800&auto=format&fit=crop",
    tag: "Industrial",
    types: [
      "Complete assembly kits",
      "High-pressure configurations",
      "Chemical-resistant polymer grades",
    ],
    materials: "NBR, HNBR, FKM — selected to match media and operating pressure",
    applications:
      "Complete pneumatic seal assemblies for heavy industrial machinery. Kits supplied to support preventive maintenance and overhaul programmes across cement, steel, and power sector customers.",
    note: "Available in standard and custom sizes; batch documentation on request."
  },
  {
    id: "trunnion",
    title: "Trunnion Shaft Bushing",
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=800&auto=format&fit=crop",
    imageFallback: "https://images.unsplash.com/photo-1621503378564-9276d337f711?q=80&w=800&auto=format&fit=crop",
    tag: "Power & Industrial",
    types: [
      "Standard bore sizes",
      "Custom bore and length to drawing",
      "High wear-resistance grades",
    ],
    materials: "Advanced polymer composites, reinforced thermoplastic compounds",
    applications:
      "High-precision bushings for trunnion shaft applications in power plant auxiliary equipment, heavy industrial machinery, and pumping stations.",
    note: "Supplied to dimensional drawing; material alternatives available on request."
  },
  {
    id: "o-rings",
    title: "\"O\" Rings & Gaskets",
    icon: <Box className="w-6 h-6 text-primary" />,
    image: "https://images.unsplash.com/photo-1580584126903-c17d41830450?q=80&w=800&auto=format&fit=crop",
    imageFallback: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop",
    tag: "Standard & Custom",
    types: [
      "Standard AS568 / BS1806 / metric sizes",
      "Custom cross-section profiles",
      "High-temperature / cryogenic variants",
    ],
    materials: "FKM (Viton), Silicone, NBR, EPDM — matched by media, temperature, and pressure",
    applications:
      "Static and dynamic sealing across all sectors. High-temperature FKM grades for power plant and process industry applications. Silicone grades for food-grade and clean-room environments.",
    note: "Material certification and batch traceability available."
  }
];

export default function Products() {
  return (
    <div className="flex flex-col w-full pb-24">

      {/* ── Header ── */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1621503378564-9276d337f711?q=80&w=2070&auto=format&fit=crop)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/60" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl">
            <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-4">
              Product Range
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Precision Products
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              Six product categories manufactured to customer specification. Standard
              configurations are available from stock; custom designs are developed against
              drawing or application description.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Products Grid ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeIn}
                transition={{ delay: (index % 2) * 0.08 }}
                className="group border border-border bg-card flex flex-col h-full hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                data-testid={`card-product-${product.id}`}
              >
                {/* Product image */}
                <div className="relative h-48 overflow-hidden bg-muted shrink-0">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = product.imageFallback;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/30 to-transparent" />

                  {/* Tag */}
                  <div className="absolute top-3 left-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/80 bg-foreground/60 px-2.5 py-1 backdrop-blur-sm">
                      {product.tag}
                    </span>
                  </div>

                  {/* Icon floating at bottom of image */}
                  <div className="absolute bottom-3 right-4 bg-card/90 p-2 border border-border backdrop-blur-sm">
                    {product.icon}
                  </div>
                </div>

                {/* Title row */}
                <div className="px-7 pt-5 pb-2">
                  <h3 className="text-xl font-bold text-card-foreground">{product.title}</h3>
                </div>

                <div className="px-7 pb-7 space-y-5 flex-1 flex flex-col">
                  {/* Types */}
                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest mb-2.5">
                      Types / Configurations
                    </h4>
                    <ul className="space-y-1.5">
                      {product.types.map((t, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-card-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Details card */}
                  <div className="bg-muted/60 border border-border p-5 text-sm space-y-3 flex-1">
                    <div>
                      <span className="font-semibold text-foreground block mb-0.5">Materials:</span>
                      <span className="text-muted-foreground">{product.materials}</span>
                    </div>
                    <div className="border-t border-border pt-3">
                      <span className="font-semibold text-foreground block mb-0.5">Applications:</span>
                      <span className="text-muted-foreground">{product.applications}</span>
                    </div>
                    {product.note && (
                      <div className="border-t border-border pt-3 flex items-start gap-2">
                        <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider shrink-0 mt-0.5">Note</span>
                        <span className="text-xs text-muted-foreground">{product.note}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom R&D Banner */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mt-14 relative overflow-hidden border-l-4 border-primary bg-foreground text-white"
          >
            <div
              className="absolute inset-0 bg-cover bg-center opacity-5"
              style={{ backgroundImage: "url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2070&auto=format&fit=crop)" }}
            />
            <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="flex items-start gap-5 max-w-2xl">
                <div className="bg-primary/20 border border-primary/30 p-3 shrink-0 mt-1">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-2">
                    Custom Development
                  </p>
                  <h3 className="text-2xl font-bold mb-3">Custom Products & R&D</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Our R&D department, active since 2002, has developed polymer formulations
                    for DRDO missile systems, naval propulsion bearings, and specialised
                    industrial applications. Submit your drawing or specification — we will
                    confirm material selection, tooling feasibility, and lead time.
                  </p>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 px-8 rounded-sm"
                data-testid="button-custom-enquiry"
              >
                <Link href="/contact">Submit Specification</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
