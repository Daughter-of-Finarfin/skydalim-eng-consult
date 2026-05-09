import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation
} from "react-router-dom";
import { 
  Building2, 
  ShieldCheck, 
  BarChart3, 
  Settings2, 
  MapPin, 
  Phone,
  ArrowRight,
  Menu,
  ChevronRight,
  Zap,
  Anchor,
  Settings
} from "lucide-react";
import { SafeImage } from "./components/SafeImage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Counter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9,]/g, "");
  const hasComma = value.includes(",");

  const count = useMotionValue(0);
  const springValue = useSpring(count, { stiffness: 45, damping: 15 });
  const roundedValue = useTransform(springValue, (latest) => Math.floor(latest));
  
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      count.set(numericValue);
    }
  }, [isInView, count, numericValue]);

  useEffect(() => {
    return roundedValue.on("change", (latest) => {
      let formatted = latest.toString();
      if (hasComma) {
        formatted = latest.toLocaleString();
      }
      setDisplayValue(formatted + suffix);
    });
  }, [roundedValue, hasComma, suffix]);

  return <span ref={ref}>{displayValue}</span>;
}

function Home() {
  return (
    <main className="bg-surface">
      {/* Hero Section */}
      <section id="hero-home" className="relative overflow-hidden border-b border-outline">
        <div className="absolute inset-0 report-grid pointer-events-none opacity-50" />
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 flex flex-col gap-12"
            >
              <div className="border-l-4 border-primary pl-0 md:pl-10 space-y-6">
                <h1 className="text-5xl md:text-7xl font-display font-medium text-primary leading-[1.1] tracking-tight">
                  Unified Engineering
                </h1>
                <p className="text-xl md:text-2xl text-secondary font-display font-light leading-relaxed max-w-2xl">
                  Bridging the critical gap between conceptual design and complex site realities.
                </p>
              </div>

              <div className="pl-0 md:pl-11 space-y-12">
                <p className="text-secondary leading-relaxed max-w-2xl text-[16px]">
                  Skydalim Engineering emerged from a singular observation in the AEC industry: the friction between disconnected design disciplines often leads to inefficiencies on-site. Our story is one of integration. By housing Structural, M&E, and Geotechnical expertise under one technical roof, we ensure that every system is coordinated before a single foundation is poured.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full">
                  {[
                    { name: 'Structural', icon: Building2 },
                    { name: 'M&E', icon: Zap },
                    { name: 'Geotechnical', icon: Anchor },
                    { name: 'Site Support', icon: Settings }
                  ].map((item) => (
                    <div key={item.name} className="border border-outline p-4 md:p-6 rounded-2xl flex flex-col items-center md:items-start text-center md:text-left gap-4 md:gap-5 bg-white backdrop-blur-sm group hover:border-primary transition-all duration-500 hover:shadow-xl hover:shadow-primary/5">
                      <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center border border-outline group-hover:border-primary/30 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold text-secondary group-hover:text-primary transition-colors">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="md:col-span-5 relative"
            >
              <div className="w-full aspect-[4/5] bg-surface-dim relative overflow-hidden shadow-2xl rounded-[2.5rem] border border-outline group">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop" 
                  alt="Engineering Precision" 
                  containerClassName="w-full h-full"
                  className="grayscale opacity-90 transition-transform duration-[4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-10 left-10 p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                  <div className="text-[10px] font-mono uppercase tracking-widest opacity-80 mb-1">Current Spec</div>
                  <div className="text-xl font-display font-light">HEB-500 / Steel Analysis</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-surface border-b border-outline py-xl">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-xl text-center">
            {[
              { label: 'Engineering Years', value: '25+' },
              { label: 'Certified Projects', value: '1,200+' },
              { label: 'Core Disciplines', value: '08' },
              { label: 'Safety Compliance', value: '100%' },
            ].map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="label-minimal mb-3 font-mono">{stat.label}</div>
                <div className="text-4xl font-display font-light tracking-tighter text-primary">
                  <Counter value={stat.value} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-xl md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex justify-between items-end mb-xl border-b border-outline pb-md">
            <div>
              <h2 className="text-4xl font-display font-light text-primary tracking-tight">Featured Works</h2>
              <p className="text-secondary text-sm mt-2 uppercase tracking-widest font-mono font-bold">Volume / 03</p>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-gutter">
            {/* Project 1 */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="md:col-span-8 group relative overflow-hidden bg-surface-dim aspect-[16/9] md:aspect-auto md:h-[500px] border border-outline rounded-2xl"
            >
              <SafeImage 
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop" 
                alt="SkyLine Residences"
                containerClassName="w-full h-full"
                className="grayscale opacity-80 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100"
              />
              <div className="absolute top-0 left-0 p-lg w-full flex justify-between items-start pointer-events-none">
                <span className="label-minimal bg-white/80 backdrop-blur-sm px-4 py-2 border border-outline block w-fit">Residential Engineering / SRC-45</span>
                <div className="text-[9px] font-mono bg-primary text-white px-2 py-1 uppercase tracking-widest hidden md:block">
                  Lat: 55.6761° N | Long: 12.5683° E
                </div>
              </div>
              <div className="absolute bottom-0 left-0 p-lg w-full bg-gradient-to-t from-white/95 via-white/80 to-transparent">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-display font-light text-primary">SkyLine Residences</h3>
                    <p className="text-xs text-secondary mt-1 font-mono uppercase tracking-wider">Metrics: 45 Stories / 1.2M MT / SRC Structural</p>
                  </div>
                  <div className="hidden md:block">
                    <ArrowRight className="w-6 h-6 text-primary group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-4 group relative overflow-hidden border border-outline bg-white aspect-square md:h-[500px] rounded-2xl"
            >
              <SafeImage 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop" 
                alt="Nexus Tech Park"
                containerClassName="w-full h-full"
                className="transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/40 to-transparent" />
              <div className="absolute top-0 right-0 p-4">
                <div className="text-[8px] font-mono bg-white/80 border border-outline px-2 py-1 uppercase font-bold text-secondary">
                  PY_MOD: HVAC_V2
                </div>
              </div>
              <div className="absolute bottom-0 left-0 p-lg">
                <span className="label-minimal bg-primary text-white px-2 py-0.5 mb-2 inline-block">Commercial</span>
                <h3 className="text-2xl font-display font-light text-primary">Nexus Tech Park</h3>
              </div>
            </motion.div>

            {/* Project 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-12 group overflow-hidden rounded-2xl border border-outline bg-white grid md:grid-cols-2"
            >
              <div className="p-lg flex flex-col justify-center">
                <span className="inline-block border border-primary/20 px-xs py-0.5 mb-sm font-mono text-[10px] uppercase text-primary rounded-lg w-fit">Industrial Spec / PY_SYS: STEEL_DASH</span>
                <h3 className="text-3xl font-display font-light text-primary mb-md">Titan Logistics Center</h3>
                <p className="text-secondary mb-xl leading-relaxed text-sm">
                  Large-span steel structure engineering and specialized heavy-load foundation design for automated logistics.
                </p>
                <div className="grid grid-cols-2 gap-sm">
                  <div className="border-l border-outline pl-4">
                    <div className="font-mono text-[9px] text-secondary uppercase tracking-wider">Span Width</div>
                    <div className="text-lg font-light text-primary">120m Clear</div>
                  </div>
                  <div className="border-l border-outline pl-4">
                    <div className="font-mono text-[9px] text-secondary uppercase tracking-wider">Capacity</div>
                    <div className="text-lg font-light text-primary">52.4k SQM</div>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden min-h-[300px]">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop" 
                  alt="Industrial Warehouse"
                  containerClassName="w-full h-full"
                  className="grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Engineering Framework */}
      <section className="py-xl md:py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid md:grid-cols-12 gap-xl">
            <div className="md:col-span-4">
              <h2 className="text-3xl md:text-4xl font-display font-light text-primary mb-md tracking-tight">The Engineering Framework</h2>
              <p className="text-secondary mb-xl leading-relaxed text-sm">
                Our methodology is rooted in the "Engineering Report" philosophy—prioritizing technical accuracy over decorative elements.
              </p>
              <div className="pt-md border-t border-outline">
                <div className="font-mono text-[10px] text-primary uppercase tracking-widest mb-2 font-bold">Core Principle</div>
                <blockquote className="italic text-secondary font-display text-sm">
                  "Reliability is the byproduct of structural integrity and data-driven design."
                </blockquote>
              </div>
            </div>

            <div className="md:col-span-8 grid md:grid-cols-2 gap-gutter">
              {[
                { 
                  icon: Building2, 
                  title: 'Integrated Approach', 
                  desc: 'We bridge the gap between structural stability and M&E functionality through simultaneous design cycles.' 
                },
                { 
                  icon: ShieldCheck, 
                  title: 'Safety-First Philosophy', 
                  desc: 'Every calculation is triple-verified against Eurocodes and local building regulations.' 
                },
                { 
                  icon: BarChart3, 
                  title: 'Cost-Efficiency', 
                  desc: 'Using advanced BIM modeling and quantity estimation, we optimize material usage.' 
                },
                { 
                  icon: Settings2, 
                  title: 'Technical Precision', 
                  desc: 'Our blueprints are high-fidelity documents ready for immediate implementation by contractors.' 
                },
              ].map((item, idx) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-outline p-md flex flex-col gap-sm hover:border-primary transition-all rounded-2xl"
                >
                  <div className="w-8 h-8 flex items-center justify-center text-primary">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-medium text-primary uppercase tracking-tight">{item.title}</h3>
                  <p className="text-sm text-secondary leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Specifications Table */}
      <section className="py-xl md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-xl">
            <h2 className="text-4xl font-display font-light text-primary mb-4 tracking-tight">Technical Data Types</h2>
            <p className="text-secondary text-sm uppercase tracking-[0.2em] font-mono font-bold">PyCore Engine Input Table</p>
          </div>

          <div className="overflow-x-auto border border-outline rounded-3xl">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-primary text-on-primary">
                  <th className="p-8 font-mono text-[10px] uppercase tracking-[0.2em] border-r border-white/10">Discipline</th>
                  <th className="p-8 font-mono text-[10px] uppercase tracking-[0.2em] border-r border-white/10">Technical Scope</th>
                  <th className="p-8 font-mono text-[10px] uppercase tracking-[0.2em]">Compliance Status</th>
                </tr>
              </thead>
              <tbody className="text-sm text-secondary">
                {[
                  { d: 'Structural Engineering', s: 'RC Design, Steel Structure, Foundation Design, Retrofitting', c: 'Certified ISO 9001' },
                  { d: 'M&E Services', s: 'HVAC, Fire Fighting, Electrical LV/HV, Plumbing & Drainage', c: 'Internationally Compliant' },
                  { d: 'Soil Investigation', s: 'Borehole Drilling, SPT Tests, Lab Analysis, Geophysical Survey', c: 'Field Ready' },
                  { d: 'BIM & Drafting', s: 'LOD 300-500 Modeling, Clash Detection, 4D Scheduling', c: 'Tech-Enabled' },
                ].map((row, idx) => (
                  <tr key={row.d} className={`${idx % 2 === 0 ? 'bg-surface-dim' : 'bg-white'} border-b border-outline last:border-0 hover:bg-primary/5 transition-colors`}>
                    <td className="p-8 font-medium text-primary border-r border-outline uppercase tracking-tighter text-lg">{row.d}</td>
                    <td className="p-8 border-r border-outline leading-relaxed">{row.s}</td>
                    <td className="p-8">
                      <span className="bg-white border border-outline text-primary font-mono text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest shadow-sm">
                        {row.c}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-32 text-center text-primary relative overflow-hidden border-t border-outline">
        <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <h1 className="hero-title-minimal mb-6 md:mb-xl">Form follows structure.</h1>
          <p className="text-[16px] text-secondary mb-12 md:mb-xl max-w-full md:max-w-2xl mx-auto leading-relaxed px-4">
            Contact our studio for a comprehensive project assessment and structural consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-md">
            <button className="border border-primary px-12 py-5 font-mono text-[11px] uppercase tracking-[0.3em] hover:bg-primary hover:text-on-primary transition-all font-bold rounded-xl">
              Request Quote
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function PagePlaceholder({ title }: { title: string }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-xl">
      <h2 className="text-4xl font-display font-light mb-md uppercase tracking-widest">{title}</h2>
      <p className="text-secondary max-w-md text-center font-mono text-sm leading-relaxed">
        [SYSTEM: PAGE_DRAFT_PENDING] <br />
        <span className="text-[10px] text-outline mt-4 block">Please upload the screenshot or design for this page in the chat to implement the full layout. Currently operating on structural defaults.</span>
      </p>
    </div>
  );
}

function About() {
  return (
    <main className="bg-surface min-h-screen">
      {/* Hero Section */}
      <section id="hero-about" className="relative overflow-hidden border-b border-outline">
        <div className="absolute inset-0 report-grid pointer-events-none opacity-50" />
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 flex flex-col gap-12"
            >
              <div className="border-l-4 border-primary pl-0 md:pl-10 space-y-6">
                <h1 className="text-5xl md:text-7xl font-display font-medium text-primary leading-[1.1] tracking-tight">
                  Studio Profile
                </h1>
                <p className="text-xl md:text-2xl text-secondary font-display font-light leading-relaxed max-w-2xl">
                  A legacy of technical precision and architectural integrity.
                </p>
              </div>

              <div className="pl-0 md:pl-11 space-y-12">
                <p className="text-secondary leading-relaxed max-w-2xl text-[16px]">
                  Skydalim Engineering is defined by a rigorous commitment to technical evidence. For over two decades, our studio has operated as the analytical foundation for projects that demand more than just aesthetic resolve—they demand structural truth.
                </p>

                <div className="grid grid-cols-2 gap-12 pt-4">
                  <div>
                    <div className="text-5xl font-display font-medium text-primary mb-2">25+</div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-secondary font-bold">Years Operating</div>
                  </div>
                  <div>
                    <div className="text-5xl font-display font-medium text-primary mb-2">1.2k</div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-secondary font-bold">Global Projects</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="md:col-span-5 relative"
            >
              <div className="aspect-[4/5] bg-surface-dim border border-outline flex items-center justify-center overflow-hidden rounded-[2.5rem] shadow-2xl group">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop" 
                  alt="Engineering Studio" 
                  containerClassName="w-full h-full"
                  className="grayscale opacity-90 transition-transform duration-[4s] group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-xl md:py-32 border-b border-outline">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid md:grid-cols-2 gap-xl items-center">
            <div>
              <h2 className="text-3xl font-display font-light text-primary mb-md uppercase tracking-tight">Our Philosophy</h2>
              <p className="text-secondary leading-relaxed mb-md">
                We don't just build structures; we design environments that endure. Our approach integrates soil mechanics, structural integrity, and mechanical efficiency into a single, cohesive engineering report.
              </p>
              <div className="space-y-4 font-mono text-[11px] uppercase tracking-widest text-primary">
                <div className="flex items-center gap-2 border-b border-outline pb-2">
                  <span className="text-outline">01</span> Mathematical Rigor
                </div>
                <div className="flex items-center gap-2 border-b border-outline pb-2">
                  <span className="text-outline">02</span> Sustainable Materials
                </div>
                <div className="flex items-center gap-2 border-b border-outline pb-2">
                  <span className="text-outline">03</span> Regulatory Excellence
                </div>
              </div>
            </div>
            <div className="relative aspect-square bg-surface-dim border border-outline flex items-center justify-center overflow-hidden rounded-2xl">
               <div className="w-[80%] h-[80%] border border-primary/20 absolute rotate-12" />
               <div className="w-[80%] h-[80%] border border-primary/20 absolute -rotate-12" />
               <SafeImage 
                 src="https://images.unsplash.com/photo-1503387762-592dea58f2d0?q=80&w=1000&auto=format&fit=crop" 
                 alt="Architectural Blueprint"
                 containerClassName="w-full h-full"
                 className="grayscale opacity-50"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Team/Leadership Grid */}
      <section className="py-xl md:py-32">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-xl">
            <h2 className="text-3xl font-display font-light text-primary mb-2 uppercase tracking-tight">Technical Leadership</h2>
            <p className="text-secondary font-mono text-[10px] uppercase tracking-widest">Certified Professional Engineers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {[
              { name: 'Dr. Elias Vance', role: 'Principal Structural Engineer', id: 'PE-4492', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop' },
              { name: 'Sarah Chen', role: 'Lead M&E Consultant', id: 'ME-8831', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop' },
              { name: 'Marcus Thorne', role: 'Director of Soil Mechanics', id: 'GE-1102', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop' }
            ].map((member, i) => (
              <div key={i} className="border border-outline p-md hover:border-primary transition-all group rounded-2xl">
                <div className="w-full aspect-[4/5] bg-surface-dim mb-md grayscale group-hover:grayscale-0 transition-all overflow-hidden border border-outline rounded-xl">
                  <SafeImage 
                    src={member.img} 
                    alt={member.name}
                    containerClassName="w-full h-full"
                  />
                </div>
                <h3 className="text-lg font-display font-medium text-primary uppercase">{member.name}</h3>
                <p className="text-sm text-secondary mb-4">{member.role}</p>
                <div className="font-mono text-[9px] text-outline uppercase border-t border-outline pt-2">Reg: {member.id} / Verified</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  description: string;
  metrics: { label: string; value: string }[];
  image: string;
  status: string;
}

function CaseStudies() {
  const studies: CaseStudy[] = [
    {
      id: "CS-001",
      title: "The Vertex Pavilion",
      category: "Structural Analysis",
      description: "A complex geometric structural analysis for a self-supporting glass and steel pavilion in Copenhagen.",
      metrics: [
        { label: "Steel Weight", value: "450 Tonnes" },
        { label: "Glass Area", value: "1,200 SQM" },
        { label: "Span", value: "32 Meters" }
      ],
      image: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da?q=80&w=1200&auto=format&fit=crop",
      status: "Completed 2023"
    },
    {
      id: "CS-002",
      title: "Omni Industrial Hub",
      category: "M&E Optimization",
      description: "Full mechanical and electrical overhaul of a 55,000 SQM distribution center with sustainable cooling systems.",
      metrics: [
        { label: "Energy Savings", value: "22% Annually" },
        { label: "HVAC Load", value: "4.5 MW" },
        { label: "LOD Level", value: "500 (BIM)" }
      ],
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
      status: "Operational"
    },
    {
      id: "CS-003",
      title: "Seashore Foundation",
      category: "Geotechnical Engineering",
      description: "High-salt environment soil stabilization and deep piling analysis for a luxury beachfront development.",
      metrics: [
        { label: "Pile Depth", value: "45 Meters" },
        { label: "Soil Class", value: "Category E" },
        { label: "Water Table", value: "-2.5 Meters" }
      ],
      image: "https://images.unsplash.com/photo-1590487988256-9ed24133463e?q=80&w=1200&auto=format&fit=crop",
      status: "Under Construction"
    },
    {
      id: "CS-004",
      title: "Nova Bridge System",
      category: "Infrastructure",
      description: "Dynamic load testing and seismic retrofitting for a multi-span urban bridge connection.",
      metrics: [
        { label: "Design Life", value: "120 Years" },
        { label: "Seismic Zone", value: "Class 4" },
        { label: "Max Load", value: "850 kN" }
      ],
      image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=1200&auto=format&fit=crop",
      status: "Verification Phase"
    }
  ];

  return (
    <main className="bg-surface min-h-screen">
      <section id="hero-case-studies" className="relative overflow-hidden border-b border-outline">
        <div className="absolute inset-0 report-grid pointer-events-none opacity-50" />
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 flex flex-col gap-12"
            >
              <div className="border-l-4 border-primary pl-0 md:pl-10 space-y-6">
                <h1 className="text-5xl md:text-7xl font-display font-medium text-primary leading-[1.1] tracking-tight">
                  Case Studies
                </h1>
                <p className="text-xl md:text-2xl text-secondary font-display font-light leading-relaxed max-w-2xl">
                  Empirical data from our most rigorous technical challenges.
                </p>
              </div>

              <div className="pl-0 md:pl-11 space-y-12">
                <p className="text-secondary leading-relaxed max-w-2xl text-[16px]">
                  Transparency in engineering is paramount. In this archive, we disassemble our most complex builds to show the structural logic, material choices, and site-specific solutions that defined their success.
                </p>

                <div className="flex gap-16 pt-4">
                  <div>
                    <div className="text-5xl font-display font-medium text-primary mb-2">04</div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-secondary font-bold">Key Analyses</div>
                  </div>
                  <div>
                    <div className="text-5xl font-display font-medium text-primary mb-2">100%</div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-secondary font-bold">Data Fidelity</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="md:col-span-5 relative"
            >
              <div className="aspect-[4/5] bg-surface-dim border border-outline flex items-center justify-center overflow-hidden rounded-[2.5rem] shadow-2xl group">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop" 
                  alt="Case Study Landmark" 
                  containerClassName="w-full h-full"
                  className="grayscale transition-transform duration-[4s] group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-xl md:py-32">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="space-y-32">
            {studies.map((study, index) => (
              <motion.div 
                key={study.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`grid md:grid-cols-12 gap-xl items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`md:col-span-7 relative ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                  <div className="aspect-[16/10] overflow-hidden border border-outline relative group rounded-2xl">
                    <SafeImage 
                      src={study.image} 
                      alt={study.title}
                      containerClassName="w-full h-full"
                      className="grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 font-mono text-[9px] bg-white border border-outline px-3 py-1 uppercase tracking-widest text-primary shadow-sm rounded-lg">
                      Ref: {study.id}
                    </div>
                  </div>
                </div>

                <div className={`md:col-span-5 ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                  <div className="space-y-md">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary bg-primary/5 px-2 py-1 border border-primary/10">
                      {study.category}
                    </span>
                    <h2 className="text-3xl font-display font-light text-primary uppercase tracking-tight">{study.title}</h2>
                    <p className="text-secondary text-sm leading-loose">
                      {study.description}
                    </p>
                    
                    <div className="pt-md grid grid-cols-1 gap-2">
                      {study.metrics.map((m, i) => (
                        <div key={i} className="flex justify-between items-center py-2 border-b border-outline last:border-0">
                          <span className="font-mono text-[10px] uppercase text-outline">{m.label}</span>
                          <span className="font-display font-medium text-primary">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-md">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        <span className="font-mono text-[9px] uppercase tracking-widest text-primary">{study.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-xl md:py-32 bg-primary text-on-primary md:my-32 md:rounded-[40px]">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-display font-light mb-xl leading-snug">
              Every project is an opportunity to redefine structural boundaries through mathematical rigor.
            </h2>
            <div className="flex flex-wrap gap-xl">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest mb-2 opacity-60">Verified Success</div>
                <div className="text-3xl font-display font-light">100%</div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest mb-2 opacity-60">Engineering Audits</div>
                <div className="text-3xl font-display font-light">Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Services() {
  const services = [
    {
      id: "01",
      title: "Structural Engineering",
      description: "Comprehensive analysis and design of complex structures including reinforced concrete, structural steel, and timber framing. We specialize in high-rise stability and long-span configurations.",
      features: ["FEA Analysis", "Seismic Retrofitting", "Dynamic Load Testing", "Material Optimization"],
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "02",
      title: "M&E Consultation",
      description: "Mechanical and Electrical systems design focused on operational efficiency and sustainability. Our solutions integrate HVAC, fire protection, and electrical infrastructure into cohesive systems.",
      features: ["Energy Auditing", "HVAC Simulation", "Vertical Transportation", "Power Distribution"],
      image: "https://images.unsplash.com/photo-1558444479-c86e4efcd4dc?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "03",
      title: "Geotechnical Analysis",
      description: "Detailed subsurface investigation and soil mechanics to ensure foundation integrity in challenging environments, including coastal developments and seismic zones.",
      features: ["Borehole Investigation", "Piling Design", "Slope Stability", "Marine Geotechnics"],
      image: "https://images.unsplash.com/photo-1590487988256-9ed24133463e?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "04",
      title: "BIM & Digital Twin",
      description: "Advanced Building Information Modeling to facilitate clash detection, facility management, and construction sequencing. We deliver LOD 500 models for full project lifecycle management.",
      features: ["LOD 500 Modeling", "Clash Detection", "4D Scheduling", "Asset Management"],
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  return (
    <main className="bg-surface min-h-screen">
      {/* Hero */}
      <section id="hero-services" className="relative overflow-hidden border-b border-outline">
        <div className="absolute inset-0 report-grid pointer-events-none opacity-50" />
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 flex flex-col gap-12"
            >
              <div className="border-l-4 border-primary pl-0 md:pl-10 space-y-6">
                <h1 className="text-5xl md:text-7xl font-display font-medium text-primary leading-[1.1] tracking-tight">
                  Engineering Excellence
                </h1>
                <p className="text-xl md:text-2xl text-secondary font-display font-light leading-relaxed max-w-2xl">
                  Integrated consultancy for the full project lifecycle.
                </p>
              </div>

              <div className="pl-0 md:pl-11 space-y-12">
                <p className="text-secondary leading-relaxed max-w-2xl text-[16px]">
                  We provide a full spectrum of engineering consultancy services, from initial site investigation to final structural certification. Our multi-disciplinary approach eliminates the coordination gaps that plague modern construction.
                </p>

                <div className="grid grid-cols-2 gap-12 md:gap-x-16 pt-4">
                  {[
                    { label: 'Reliability', value: '100%' },
                    { label: 'Disciplines', value: '08' }
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-5xl font-display font-medium text-primary mb-2">{stat.value}</div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-secondary font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="md:col-span-5 relative"
            >
              <div className="aspect-[4/5] bg-surface-dim border border-outline flex items-center justify-center overflow-hidden rounded-[2.5rem] shadow-2xl group">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop" 
                  alt="Engineering Abstract" 
                  containerClassName="w-full h-full"
                  className="grayscale opacity-90 transition-transform duration-[4s] group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-xl md:py-32">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 gap-24">
            {services.map((service, idx) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="grid md:grid-cols-2 gap-xl items-center"
              >
                <div className={`${idx % 2 !== 0 ? 'md:order-2' : ''}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-mono text-xl text-outline">{service.id}</span>
                    <div className="h-[1px] w-12 bg-primary/20" />
                  </div>
                  <h2 className="text-3xl font-display font-light text-primary uppercase tracking-tight mb-md">
                    {service.title}
                  </h2>
                  <p className="text-secondary text-sm leading-loose mb-xl">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {service.features.map(feature => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className="w-1 h-1 bg-primary rounded-full" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-primary">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`relative aspect-[4/3] overflow-hidden border border-outline grayscale hover:grayscale-0 transition-all duration-700 ${idx % 2 !== 0 ? 'md:order-1' : ''} rounded-2xl`}>
                   <SafeImage 
                     src={service.image} 
                     alt={service.title}
                     containerClassName="w-full h-full"
                     className="transition-transform duration-1000 hover:scale-105"
                   />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Workflow */}
      <section className="py-xl md:py-32 border-t border-outline bg-surface-dim">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-xl">
            <h2 className="text-2xl font-display font-light text-primary uppercase tracking-widest">Our Methodology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
            {[
              { step: "01", title: "Diagnostic", desc: "Initial site assessment and requirement mapping." },
              { step: "02", title: "Simulation", desc: "Rigorous computational analysis and stress testing." },
              { step: "03", title: "Refinement", desc: "Optimization of structural efficiency and cost." },
              { step: "04", title: "Certification", desc: "Final verification and regulatory endorsement." }
            ].map(item => (
              <div key={item.step} className="p-md border border-outline bg-white hover:bg-primary hover:text-on-primary transition-all group rounded-2xl">
                <div className="font-mono text-sm mb-4 opacity-40 group-hover:opacity-100">{item.step}</div>
                <h3 className="text-lg font-display font-medium uppercase mb-2">{item.title}</h3>
                <p className="text-xs opacity-70 group-hover:opacity-90 leading-normal">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Projects() {
  const projects = [
    {
      id: "PR-2024-01",
      title: "SkyLine Residences",
      location: "Oslo, Norway",
      category: "Residential Structural",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop",
      specs: ["45 Stories", "Post-Tensioned Concrete", "Seismic Isolation"]
    },
    {
      id: "PR-2023-08",
      title: "Nexus Tech Park",
      location: "San Jose, CA",
      category: "Commercial M&E",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
      specs: ["Net Zero Energy", "Smart HVAC", "Solar Integration"]
    },
    {
      id: "PR-2023-12",
      title: "Titan Logistics Hub",
      location: "Hamburg, Germany",
      category: "Industrial Infrastructure",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop",
      specs: ["Large Span Steel", "Heavy Load Flooring", "Automated BIM"]
    },
    {
      id: "PR-2022-05",
      title: "Copenhagen Metro Ext.",
      location: "Copenhagen, Denmark",
      category: "Geotechnical Analysis",
      image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1000&auto=format&fit=crop",
      specs: ["TBM Analysis", "Soft Soil Stabilization", "Subsea Foundations"]
    },
    {
      id: "PR-2024-03",
      title: "The Helix Bridge",
      location: "Singapore",
      category: "Structural Pedestrian",
      image: "https://images.unsplash.com/photo-1520038411769-78ccad27f7c4?q=80&w=1000&auto=format&fit=crop",
      specs: ["Double Helix Design", "SS 2205 Steel", "Integrated Lighting"]
    },
    {
      id: "PR-2021-11",
      title: "Summit Data Center",
      location: "Reykjavik, Iceland",
      category: "M&E Systems",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?q=80&w=1000&auto=format&fit=crop",
      specs: ["Geothermal Cooling", "2N Power Redundancy", "Modular Design"]
    }
  ];

  return (
    <main className="bg-surface min-h-screen">
      <section id="hero-projects" className="relative overflow-hidden border-b border-outline">
        <div className="absolute inset-0 report-grid pointer-events-none opacity-50" />
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 flex flex-col gap-12"
            >
              <div className="border-l-4 border-primary pl-0 md:pl-10 space-y-6">
                <h1 className="text-5xl md:text-7xl font-display font-medium text-primary leading-[1.1] tracking-tight">
                  Work Archive
                </h1>
                <p className="text-xl md:text-2xl text-secondary font-display font-light leading-relaxed max-w-2xl">
                  A global ledger of realized structural architectures.
                </p>
              </div>

              <div className="pl-0 md:pl-11 space-y-12">
                <p className="text-secondary leading-relaxed max-w-2xl text-[16px]">
                  From residential high-rises to industrial distribution centers, our archive represents a comprehensive ledger of realized structural and system architectures across multiple sectors. Every entry represents a verified engineering outcome.
                </p>

                <div className="flex gap-16 pt-4">
                  <div>
                    <div className="text-5xl font-display font-medium text-primary mb-2">1.2k</div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-secondary font-bold">Realized Assets</div>
                  </div>
                  <div>
                    <div className="text-5xl font-display font-medium text-primary mb-2">45k</div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-secondary font-bold">Model Hours</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="md:col-span-5 relative"
            >
              <div className="aspect-[4/5] bg-surface-dim border border-outline flex items-center justify-center overflow-hidden rounded-[2.5rem] shadow-2xl group">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1503387762-592dea58f2d0?q=80&w=1200&auto=format&fit=crop" 
                  alt="Projects Landmark" 
                  containerClassName="w-full h-full"
                  className="grayscale opacity-90 transition-transform duration-[4s] group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-xl">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden border border-outline relative mb-md bg-surface-dim rounded-2xl">
                  <SafeImage 
                    src={project.image} 
                    alt={project.title}
                    containerClassName="w-full h-full"
                    className="grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 font-mono text-[9px] bg-white border border-outline px-3 py-1 uppercase tracking-widest text-primary shadow-sm opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                    {project.id}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-secondary block mb-1">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-display font-light text-primary uppercase tracking-tight group-hover:text-primary/70 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowRight className="w-5 h-5 text-outline group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-outline">
                    {project.specs.slice(0, 2).map(spec => (
                      <span key={spec} className="text-[9px] font-mono text-outline uppercase border border-outline px-2 py-0.5 rounded-md">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-xl border-t border-outline">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="bg-surface-dim border border-outline p-xl flex flex-col md:flex-row justify-between items-center gap-md rounded-2xl">
            <div>
              <h2 className="text-2xl font-display font-light text-primary uppercase tracking-tight mb-2">Technical Documentation Available</h2>
              <p className="text-secondary text-sm">Detailed engineering reports for all listed projects are available upon verified request.</p>
            </div>
            <button className="bg-primary text-on-primary px-10 py-4 font-mono text-[11px] uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-sm whitespace-nowrap rounded-xl">
              Request Full Archive
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function Contact() {
  return (
    <main className="bg-surface min-h-screen">
      <section id="hero-contact" className="relative overflow-hidden border-b border-outline">
        <div className="absolute inset-0 report-grid pointer-events-none opacity-50" />
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 flex flex-col gap-12"
            >
              <div className="border-l-4 border-primary pl-0 md:pl-10 space-y-6">
                <h1 className="text-5xl md:text-7xl font-display font-medium text-primary leading-[1.1] tracking-tight">
                  Contact Studio
                </h1>
                <p className="text-xl md:text-2xl text-secondary font-display font-light leading-relaxed max-w-2xl">
                  Initiate a technical consultation or request an assessment.
                </p>
              </div>

              <div className="pl-0 md:pl-11 space-y-12">
                <p className="text-secondary leading-relaxed max-w-2xl text-[16px]">
                  Our engineering leads respond within 24 operational hours. We prioritize inquiries that include site specific data or preliminary architectural intent to fast-track technical feasibility assessments.
                </p>

                <div className="flex gap-12 pt-4">
                  <div className="flex items-center gap-5 text-primary group cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="font-mono text-sm uppercase tracking-[0.2em] font-bold">+47 (0) 90 22 11 00</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="md:col-span-5 relative"
            >
              <div className="aspect-[4/5] bg-surface-dim border border-outline flex items-center justify-center overflow-hidden rounded-[2.5rem] shadow-2xl group">
                <SafeImage 
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop" 
                  alt="Contact Studio" 
                  containerClassName="w-full h-full"
                  className="grayscale opacity-90 transition-transform duration-[4s] group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-xl md:py-32">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid md:grid-cols-12 gap-xl">
            <div className="md:col-span-7">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary">Full Name</label>
                    <input type="text" placeholder="Engineering Lead" className="w-full bg-surface-dim border border-outline px-4 py-3 rounded-xl focus:border-primary outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-secondary">Organization</label>
                    <input type="text" placeholder="Global Infra Ltd." className="w-full bg-surface-dim border border-outline px-4 py-3 rounded-xl focus:border-primary outline-none transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-secondary">Project Category</label>
                  <select className="w-full bg-surface-dim border border-outline px-4 py-3 rounded-xl focus:border-primary outline-none transition-colors appearance-none">
                    <option>Structural Analysis</option>
                    <option>M&E Optimization</option>
                    <option>Geotechnical Investigation</option>
                    <option>BIM / Digital Twin</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-secondary">Project Details</label>
                  <textarea rows={5} placeholder="Scope, milestones, and technical requirements..." className="w-full bg-surface-dim border border-outline px-4 py-3 rounded-xl focus:border-primary outline-none transition-colors resize-none" />
                </div>
                <button className="w-full md:w-auto bg-primary text-on-primary px-12 py-5 font-mono text-[11px] uppercase tracking-[0.3em] rounded-xl hover:bg-primary/90 transition-all font-bold">
                  Send Inquiry
                </button>
              </form>
            </div>

            <div className="md:col-span-5">
              <div className="bg-surface-dim border border-outline p-xl rounded-2xl space-y-12 h-full">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-outline mb-4">Studio Coordinates</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <div className="font-display font-medium text-primary">Headquarters</div>
                        <p className="text-sm text-secondary">Engineering District, 4492 Norway Plaza, Oslo</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Phone className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <div className="font-display font-medium text-primary">Technical Desk</div>
                        <p className="text-sm text-secondary">+47 (0) 90 22 11 00</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-outline mb-4">Digital Nodes</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-secondary">Inquiries: solutions@skydalim.com</p>
                    <p className="text-sm text-secondary">Careers: talent@skydalim.com</p>
                  </div>
                </div>

                <div className="pt-8 border-t border-outline">
                  <div className="font-mono text-[9px] text-outline uppercase tracking-[0.2em]">
                    Availability State: Active / Monitoring
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-surface selection:bg-secondary-container text-on-surface">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-outline h-[100px] flex items-center">
          <div className="max-w-7xl mx-auto w-full px-margin-mobile md:px-margin-desktop flex justify-between items-center">
            <div className="flex items-center gap-sm">
              <Link to="/" className="text-[14px] font-bold tracking-[0.2em] uppercase">Skydalim</Link>
            </div>
            
            <nav className="hidden md:flex items-center gap-[40px]">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Projects', path: '/projects' },
                { name: 'Case Studies', path: '/case-studies' }
              ].map((item) => (
                <div key={item.name}>
                  <NavLink item={item} />
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-primary z-50"
              >
                {isMobileMenuOpen ? <ChevronRight className="w-6 h-6 rotate-180 transition-transform" /> : <Menu className="w-6 h-6" />}
              </button>
              <Link to="/contact" className="hidden md:block bg-primary text-on-primary px-10 py-4 font-mono text-[11px] uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-sm rounded-xl">
                Contact
              </Link>
            </div>
          </div>
        </header>

        {/* Mobile menu overlay */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: isMobileMenuOpen ? 0 : "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-40 bg-white md:hidden pt-[120px] px-8 rounded-l-[40px]"
        >
          <nav className="flex flex-col gap-8">
            {[
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
              { name: 'Services', path: '/services' },
              { name: 'Projects', path: '/projects' },
              { name: 'Case Studies', path: '/case-studies' },
              { name: 'Contact', path: '/contact' }
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-display font-light uppercase tracking-widest text-primary border-b border-outline pb-4"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </motion.div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer */}
        <footer className="footer border-t border-outline py-xl px-margin-mobile md:px-margin-desktop">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-xl w-full">
            <div className="footer-item">
              <span className="label-minimal mb-2 block">Location</span>
              <span className="text-[13px] font-medium">Global Operations</span>
            </div>
            <div className="footer-item">
              <span className="label-minimal mb-2 block">Focus</span>
              <span className="text-[13px] font-medium">Structural Integrity</span>
            </div>
            <div className="footer-item md:text-right">
              <span className="label-minimal mb-2 block">© 2024 Skydalim Studio</span>
              <div className="flex gap-4 md:justify-end">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-3 h-3 border border-outline rounded-full bg-primary/5" />
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

interface NavItem {
  name: string;
  path: string;
}

function NavLink({ item }: { item: NavItem }) {
  const location = useLocation();
  const isActive = location.pathname === item.path;

  return (
    <Link 
      to={item.path} 
      className={`text-[12px] uppercase tracking-[0.1em] transition-colors hover:text-primary ${isActive ? 'text-primary font-bold' : 'text-secondary'}`}
    >
      {item.name}
    </Link>
  );
}
