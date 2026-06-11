import { motion } from "framer-motion";
import { CircleDot, Settings, ShieldCheck, Factory, Box, Activity } from "lucide-react";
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
    icon: <Settings className="w-8 h-8 text-primary" />,
    specs: [
      "Split Oil Seals (single lip)",
      "Solid Type (single lip)",
      "Metal Claded Oil Seal (single lip, dual lip)",
      "Metal Insert (single lip, dual lip)"
    ],
    materials: "Fluoro Elastomer (FKM), HNBR, Acrylonitrile Butadiene Rubber (NBR)",
    apps: "Specialised in fluoro elastomer seals for Power generation plants, Cement, Steel, Mining industries."
  },
  {
    id: "elastomeric-bearings",
    title: "Elastomeric Bearings",
    icon: <CircleDot className="w-8 h-8 text-primary" />,
    specs: [
      "Cutless Rubber Bearings",
      "Tough Synthetic Elastomeric Bearings",
      "Dry Run Shaft Bearings",
      "Line Shaft Bearings / Alloy Bearings"
    ],
    materials: "Thermoplastic Alloys, Synthetic Elastomers",
    apps: "Heavy duty pumps, propulsion systems in boats & ships, naval ships and submarines, Hydal power plants, Irrigation."
  },
  {
    id: "shock-mounts",
    title: "Shock & Vibration Mounts",
    icon: <Activity className="w-8 h-8 text-primary" />,
    specs: [
      "Anti-Vibration Dampers",
      "Heavy-duty Shock Mounts",
      "Custom Military Configurations"
    ],
    materials: "Specialized Defence-grade Polymer Blends",
    apps: "Customised for Defence sector: Navy submarines, Army aircrafts, missiles, war tankers."
  },
  {
    id: "pneumatic-kits",
    title: "Pneumatic Seal Kits",
    icon: <Factory className="w-8 h-8 text-primary" />,
    specs: [
      "Complete assembly kits",
      "High-pressure configurations",
      "Temperature resistant compounds"
    ],
    materials: "NBR, HNBR, FKM",
    apps: "Complete pneumatic seal assemblies for heavy industrial applications."
  },
  {
    id: "trunnion",
    title: "Trunnion Shaft Bushing",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    specs: [
      "High-precision tolerance",
      "Heavy load bearing capacity",
      "Wear resistant formulation"
    ],
    materials: "Advanced Polymer Composites",
    apps: "High-precision bushings for trunnion shaft applications in power and industrial sectors."
  },
  {
    id: "o-rings",
    title: "\"O\" Rings & Gaskets",
    icon: <Box className="w-8 h-8 text-primary" />,
    specs: [
      "Standard sizes available",
      "Custom profiles",
      "High temperature variants"
    ],
    materials: "FKM, Silicone, NBR, EPDM",
    apps: "General and specialized sealing applications across all industries."
  }
];

export default function Products() {
  return (
    <div className="flex flex-col w-full pb-24">
      {/* Header */}
      <section className="bg-muted py-24 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground tracking-tight">Precision Products</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Manufactured to exacting tolerances for environments where failure is not an option. From submarine propulsion to thermal power turbines.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <motion.div 
                key={product.id}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeIn}
                className="border border-border bg-card p-8 rounded-sm hover:border-primary/50 transition-colors flex flex-col h-full shadow-sm"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-muted p-4 rounded-sm border border-border shrink-0">
                    {product.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">{product.title}</h3>
                  </div>
                </div>

                <div className="space-y-6 flex-1">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-widest mb-3">Specifications / Types</h4>
                    <ul className="space-y-2">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-card-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-sm border border-border text-sm">
                    <div className="mb-3">
                      <span className="font-bold text-foreground block mb-1">Materials:</span>
                      <span className="text-muted-foreground">{product.materials}</span>
                    </div>
                    <div>
                      <span className="font-bold text-foreground block mb-1">Applications:</span>
                      <span className="text-muted-foreground">{product.apps}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom R&D Box */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="mt-16 bg-foreground text-white p-8 md:p-12 rounded-sm border-l-8 border-primary flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Custom Products & R&D</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Need a specific polymer formulation? Our R&D facility specializes in developing customized rubber and polymer products tailored to extreme operational requirements.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 px-8 rounded-sm">
              <Link href="/contact">Request Custom Dev</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
