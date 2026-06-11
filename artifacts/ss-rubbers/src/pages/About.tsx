import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, History, Target } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function About() {
  const timeline = [
    { year: "1998", title: "Established", desc: "Started producing Fluoro elastomer Rotary shaft oil seals and Pneumatic seals." },
    { year: "2002", title: "R&D Established", desc: "Developed highly specialized missile components for defence (DRDO)." },
    { year: "2008", title: "Defence Expansion", desc: "Enhanced facility to produce Shock and Vibration products for Indian Defence (Navy, war tankers)." },
    { year: "2012", title: "Marine & Power", desc: "Enhanced to manufacture Elastomeric bearings like cutless rubber for heavy duty pumps in power plants, irrigation, and marine." },
    { year: "2014", title: "Advanced Bearings", desc: "Started manufacturing Tough Synthetic Elastomeric Bearings, Alloy Bearings, Dry-Run Shaft Bearings, and Line Shaft Bearings." },
    { year: "2017", title: "Aerospace Components", desc: "Enhanced capabilities to manufacture precision polymer parts for Army Aircrafts, Helicopters, and war tankers." },
  ];

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Page Header */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1565439390232-a567eddebf15?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale mix-blend-overlay" alt="Factory" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">About S.S. Rubbers</h1>
            <p className="text-xl text-gray-300 leading-relaxed border-l-4 border-primary pl-6">
              Over two decades of precision engineering, delivering defence-grade polymer solutions to India's most demanding sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview & Quality Policy */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <div className="flex items-center gap-3 mb-6 text-primary">
                <Target className="w-8 h-8" />
                <h2 className="text-3xl font-bold text-foreground">Company Overview</h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Based in Pashamylaram, Telangana, S.S. Rubbers Pvt. Ltd. has grown from a specialized seal manufacturer into a trusted partner for India's strategic infrastructure. 
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We are a TÜV SÜD certified (ISO 9001:2015 & ISO 9000) facility. Our commitment to R&D and strict quality tolerances has made us a preferred vendor for the Navy, Army, DRDO, and major power generation utilities.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-muted border border-border p-8 md:p-12 rounded-sm relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <CheckCircle2 className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <span className="text-primary font-mono text-sm uppercase tracking-widest border border-primary px-2 py-1 rounded">Policy</span>
                  Quality Commitment
                </h3>
                <p className="text-foreground font-medium text-lg leading-relaxed italic border-l-4 border-primary/50 pl-6 mb-8">
                  "Committed to produce quality oil seals and rubber moulded products conforming to relevant specifications & standards. Achieve continual improvement in technology and upgrading of man, machine and resources."
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> ISO 9001:2015
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> DRDO Compliant
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> Naval Standards
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> Traceability
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-foreground text-white border-t-8 border-primary relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-16 text-center">
            <History className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Milestones</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">A legacy of continuous enhancement and capability expansion.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto relative">
            {/* Vertical Line */}
            <div className="absolute left-[27px] md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-white/10"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div 
                  key={index}
                  initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeIn}
                  className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[19px] md:left-1/2 md:-ml-[9px] top-1.5 w-[18px] h-[18px] rounded-full bg-primary border-4 border-foreground z-10"></div>
                  
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 flex flex-col justify-start">
                    <div className={`bg-white/5 border border-white/10 p-6 rounded-sm backdrop-blur-sm hover:bg-white/10 transition-colors ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                      <span className="text-primary font-mono font-bold text-xl mb-2 block">{item.year}</span>
                      <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Partner with a Proven Manufacturer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Experience the reliability of components trusted by India's defence and power sectors.
          </p>
          <Button asChild size="lg" className="rounded-sm font-semibold">
            <Link href="/contact" className="flex items-center gap-2">Get in Touch <ArrowRight className="w-4 h-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
