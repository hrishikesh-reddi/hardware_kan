import { motion } from "framer-motion";
import { CircleDot, Settings, ShieldCheck, Factory, Box, Activity, Wrench } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const products = [
  {
    id: "rotary-seals",
    title: "Rotary Shaft Oil Seals",
    icon: <Settings className="w-7 h-7 text-primary" />,
    types: [
      "Split Oil Seals — single lip",
      "Solid Type — single lip",
      "Metal Claded Oil Seal — single lip / dual lip",
      "Metal Insert — single lip / dual lip",
    ],
    materials: "Fluoro Elastomer (FKM), HNBR, Acrylonitrile Butadiene Rubber (NBR)",
    applications:
      "Specialised in fluoro elastomer seals for power generation plants, cement mills, steel plants, and mining equipment. Both split and solid types manufactured in single and dual lip configurations.",
    note: "Seal design accounts for temperature, operating pressure, relative motion, and chemical exposure."
  },
  {
    id: "elastomeric-bearings",
    title: "Elastomeric Bearings",
    icon: <CircleDot className="w-7 h-7 text-primary" />,
    types: [
      "Cutless Rubber Bearings",
      "Tough Synthetic Elastomeric Bearings",
      "Dry Run Shaft Bearings",
      "Line Shaft Bearings / Alloy Bearings",
    ],
    materials: "Thermoplastic alloys, Synthetic elastomers, Cutless rubber compounds",
    applications:
      "Used in heavy duty pumps and propulsion systems in boats, ships, naval vessels and submarines. Also applied in Hydal power plants and irrigation pumping stations.",
    note: "Suitable for water-lubricated and dry-run conditions."
  },
  {
    id: "shock-mounts",
    title: "Shock & Vibration Mounts / Dampers",
    icon: <Activity className="w-7 h-7 text-primary" />,
    types: [
      "Anti-Vibration Mounts",
      "Shock Dampers",
      "Mounts for Naval Vessels",
      "Mounts for Army Aircrafts & Helicopters",
      "War Tanker-grade Configurations",
    ],
    materials: "Specialised defence-grade polymer blends",
    applications:
      "Customised for Defence applications: Navy (submarines and surface vessels), Army aircrafts, missiles, and war tankers. Each configuration is designed to the specific load, frequency, and environmental conditions of the platform.",
    note: "Custom configurations available against drawing or specification."
  },
  {
    id: "pneumatic-kits",
    title: "Pneumatic Seal Kits",
    icon: <Factory className="w-7 h-7 text-primary" />,
    types: [
      "Complete assembly kits",
      "High-pressure configurations",
      "Chemical-resistant compounds",
    ],
    materials: "NBR, HNBR, FKM — selected for media compatibility",
    applications:
      "Complete pneumatic seal assemblies for heavy industrial applications. Kits are supplied to support maintenance and overhaul requirements.",
    note: "Available in standard and custom sizes."
  },
  {
    id: "trunnion",
    title: "Trunnion Shaft Bushing",
    icon: <ShieldCheck className="w-7 h-7 text-primary" />,
    types: [
      "Standard bore sizes",
      "Custom bore and length configurations",
      "High wear-resistance grades",
    ],
    materials: "Advanced polymer composites",
    applications:
      "High-precision bushings for trunnion shaft applications in power plant auxiliary equipment and heavy industrial machinery.",
    note: "Supplied to dimensional drawing; custom materials available."
  },
  {
    id: "o-rings",
    title: "\"O\" Rings & Gaskets",
    icon: <Box className="w-7 h-7 text-primary" />,
    types: [
      "Standard AS568 / BS1806 sizes",
      "Custom profiles and cross-sections",
      "High-temperature / cryogenic variants",
    ],
    materials: "FKM (Viton), Silicone, NBR, EPDM — selected by media and temperature",
    applications:
      "Static and dynamic sealing across all industrial and defence applications. High-temperature FKM grades available for power plant and process industry requirements.",
    note: "Batch certification available on request."
  }
];

export default function Products() {
  return (
    <div className="flex flex-col w-full pb-24">

      {/* Header */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(https://images.unsplash.com/photo-1621503378564-9276d337f711?q=80&w=2070&auto=format&fit=crop)` }}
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
              S.S. Rubbers manufactures oil seals, elastomeric bearings, shock mounts, and
              pneumatic seal assemblies for defence, power generation, and marine applications.
              Standard configurations and custom designs against drawing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeIn}
                transition={{ delay: (index % 2) * 0.08 }}
                className="border border-border bg-card flex flex-col h-full hover:border-primary/40 transition-colors duration-300"
                data-testid={`card-product-${product.id}`}
              >
                <div className="flex items-center gap-4 px-8 py-6 border-b border-border">
                  <div className="bg-muted p-3 border border-border shrink-0">
                    {product.icon}
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">{product.title}</h3>
                </div>

                <div className="p-8 space-y-6 flex-1 flex flex-col">
                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest mb-3">
                      Types / Configurations
                    </h4>
                    <ul className="space-y-1.5">
                      {product.types.map((t, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-card-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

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
                      <div className="border-t border-border pt-3">
                        <span className="text-[11px] font-mono text-primary font-bold uppercase tracking-wider">
                          Note:
                        </span>{" "}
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
            className="mt-14 border-l-4 border-primary bg-foreground text-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div className="flex items-start gap-5 max-w-2xl">
              <Wrench className="w-8 h-8 text-primary shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold mb-3">Custom Products & R&D</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our R&D department, established in 2002, develops polymer formulations for
                  non-standard applications. If your requirement falls outside our standard range,
                  submit your specification and we will advise on material selection, tooling, and
                  lead time.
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
          </motion.div>
        </div>
      </section>
    </div>
  );
}
