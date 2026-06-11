import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Settings, Anchor, Zap, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-foreground text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/90 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=2070&auto=format&fit=crop" 
            alt="Precision Industrial Manufacturing" 
            className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl space-y-6"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground border border-primary/30 px-4 py-2 rounded-sm font-mono text-sm font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4" />
              TÜV SÜD ISO 9001:2015 Certified
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Precision Engineered for <span className="text-primary">Critical Environments</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
              Since 1998, S.S. Rubbers Pvt. Ltd. has delivered defence-grade rubber and polymer solutions. Supplying submarines, missile components, and power plant turbines with uncompromising reliability.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="text-base rounded-sm h-14 px-8 font-semibold">
                <Link href="/products">Explore Capabilities</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base rounded-sm h-14 px-8 font-semibold bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white">
                <Link href="/contact">Request Technical Consultation</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-12 border-y border-primary-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20 text-white text-center">
            <div className="px-4">
              <div className="text-4xl md:text-5xl font-bold font-mono mb-2">25+</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">Years Excellence</div>
            </div>
            <div className="px-4">
              <div className="text-4xl md:text-5xl font-bold font-mono mb-2">ISO</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">9001:2015 Certified</div>
            </div>
            <div className="px-4">
              <div className="text-4xl md:text-5xl font-bold font-mono mb-2">DRDO</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">Approved Vendor</div>
            </div>
            <div className="px-4">
              <div className="text-4xl md:text-5xl font-bold font-mono mb-2">100%</div>
              <div className="text-sm md:text-base font-medium uppercase tracking-wider text-white/80">Quality Commitment</div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Sectors */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8"
          >
            <div className="max-w-2xl">
              <h2 className="text-sm font-mono text-primary font-bold uppercase tracking-widest mb-3">Strategic Sectors</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground leading-tight">Serving India's Most Critical Infrastructure</h3>
            </div>
            <Button asChild variant="link" className="text-primary hover:text-primary/80 p-0 h-auto font-semibold">
              <Link href="/services" className="flex items-center gap-2">
                View All Markets <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="group border border-border bg-card overflow-hidden rounded-sm flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-foreground/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img src="https://images.unsplash.com/photo-1544439002-39c4a7536fc6?q=80&w=2070&auto=format&fit=crop" alt="Defence & Aerospace" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 z-20 bg-background/90 backdrop-blur-sm p-3 rounded-sm">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold mb-3 text-card-foreground">Defence & Aerospace</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    Anti-Vibration systems, propulsion seals, and elastomeric components for Navy submarines, army aircrafts, and DRDO missile systems.
                  </p>
                </div>
                <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-foreground transition-colors">
                  Explore Capabilities <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }}
              className="group border border-border bg-card overflow-hidden rounded-sm flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-foreground/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img src="https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=2070&auto=format&fit=crop" alt="Power Generation" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 z-20 bg-background/90 backdrop-blur-sm p-3 rounded-sm">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold mb-3 text-card-foreground">Power Generation</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    High-performance fluoro elastomer seals and elastomeric bearings for thermal turbines, hydro power gates, and wind mill gearboxes.
                  </p>
                </div>
                <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-foreground transition-colors">
                  Explore Capabilities <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.4 }}
              className="group border border-border bg-card overflow-hidden rounded-sm flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-foreground/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop" alt="Marine & Heavy Industry" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 z-20 bg-background/90 backdrop-blur-sm p-3 rounded-sm">
                  <Anchor className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold mb-3 text-card-foreground">Marine & Heavy Industry</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    Cutless rubber bearings and line shaft bearings for heavy duty pumps, propulsion systems, cement, and steel manufacturing equipment.
                  </p>
                </div>
                <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-foreground transition-colors">
                  Explore Capabilities <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Highlight Section */}
      <section className="py-24 bg-muted border-y border-border relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="space-y-8"
            >
              <div>
                <h2 className="text-sm font-mono text-primary font-bold uppercase tracking-widest mb-3">Core Products</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">Engineered for Extreme Tolerance</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our product lines are manufactured to exact specifications, ensuring zero-failure operation in the harshest industrial and military environments.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Rotary Shaft Seals", icon: <Settings className="w-5 h-5" />, desc: "Solid & Split types in FKM, HNBR." },
                  { title: "Elastomeric Bearings", icon: <Anchor className="w-5 h-5" />, desc: "Cutless rubber & tough synthetic alloys." },
                  { title: "Shock Mounts", icon: <ShieldCheck className="w-5 h-5" />, desc: "Defence-grade vibration dampening." },
                  { title: "Pneumatic Kits", icon: <Factory className="w-5 h-5" />, desc: "Complete industrial seal assemblies." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 bg-background p-2 rounded border border-border text-primary shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button asChild size="lg" className="rounded-sm">
                <Link href="/products">View Complete Product Catalog</Link>
              </Button>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="relative h-[600px] w-full"
            >
              <div className="absolute inset-0 bg-primary/5 translate-x-4 translate-y-4 rounded-sm border border-primary/20"></div>
              <img 
                src="https://images.unsplash.com/photo-1621503378564-9276d337f711?q=80&w=2070&auto=format&fit=crop" 
                alt="Precision Manufacturing" 
                className="relative z-10 w-full h-full object-cover rounded-sm border border-border shadow-xl grayscale-[50%]"
              />
              
              <div className="absolute bottom-8 left-[-2rem] z-20 bg-background border border-border p-6 shadow-2xl max-w-xs rounded-sm">
                <div className="font-mono text-xs text-primary font-bold mb-2">QUALITY ASSURANCE</div>
                <p className="text-sm font-medium text-foreground leading-relaxed">
                  Every batch undergoes rigorous R&D testing to meet stringent DRDO and Navy standards before deployment.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-foreground text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Require Custom Polymer Solutions?</h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Consult with our engineering team to develop specialized rubber components tailored to your specific application requirements.
            </p>
            <Button asChild size="lg" className="h-16 px-10 text-lg rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
              <Link href="/contact">Contact Our Engineers</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
