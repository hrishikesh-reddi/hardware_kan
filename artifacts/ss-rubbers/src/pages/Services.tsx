import { motion } from "framer-motion";
import { Zap, ShieldCheck, Factory, Wind, Anchor, Target } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Services() {
  return (
    <div className="flex flex-col w-full pb-24">
      {/* Header */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')] opacity-10 mix-blend-overlay bg-cover bg-center"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Markets We Serve</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Delivering specialized elastomeric solutions to sectors that drive the nation. From deep-sea defence to critical power generation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Defence Sector */}
      <section className="py-24 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-10 h-10 text-primary" />
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Defence Services</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Trusted by the DRDO and Armed Forces. Our defence-grade components undergo rigorous testing for survival in extreme operational scenarios.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-muted p-8 rounded-sm border border-border">
              <Anchor className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-4 text-foreground">Indian Navy</h3>
              <ul className="space-y-3">
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Anti-Vibration & Shock systems</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Submarine Propulsion systems</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Marine grade seals</li>
              </ul>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.1 }} className="bg-muted p-8 rounded-sm border border-border">
              <Target className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-4 text-foreground">Aeronautics & Missiles</h3>
              <ul className="space-y-3">
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Anti-Vibration & Shock systems</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Missile Propulsion systems</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Precision Sealing elements</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Aircraft polymer parts</li>
              </ul>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }} className="bg-muted p-8 rounded-sm border border-border">
              <ShieldCheck className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-4 text-foreground">Army / War Tankers</h3>
              <ul className="space-y-3">
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Heavy Sealing elements</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Rotary elements</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Anti-Vibration systems</li>
                <li className="flex gap-2 text-muted-foreground"><span className="text-primary font-bold">•</span> Solid Tyres and Roadwheels</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industrial Sector */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Factory className="w-10 h-10 text-primary" />
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">Industrial Markets</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Heavy-duty polymer solutions engineered to minimize downtime and maximize efficiency in intensive manufacturing environments.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-background p-8 rounded-sm border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-foreground">Thermal & Hydro Power</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-foreground mb-2">Coal Based Plants:</h4>
                  <p className="text-muted-foreground text-sm">Components for Turbines, Boilers, Coal Pulveriser, and heavy-duty Pumps.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-foreground mb-2">Hydro Power Plants:</h4>
                  <p className="text-muted-foreground text-sm">Precision seals for Turbines and Water Gates.</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.1 }} className="bg-background p-8 rounded-sm border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Wind className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-foreground">Wind Energy</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                High endurance Main Bearing Rotary Seals and Gear Box components built for extreme weather and load conditions.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }} className="bg-background p-8 rounded-sm border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Factory className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-foreground">Aluminium & Steel Industry</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Temperature-resistant rubber parts for processing equipment and captive power plants handling molten materials.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.3 }} className="bg-background p-8 rounded-sm border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Factory className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-foreground">Cement Industry</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Abrasion-resistant rubber parts for Vertical & Horizontal roller mills, kilns, and material handling processing equipment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Need solutions for your industry?</h2>
          <Button asChild size="lg" className="rounded-sm">
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
