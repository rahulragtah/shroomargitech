import { motion } from "motion/react";
import { FlaskConical, Thermometer, Layers, Hand, Verified } from "lucide-react";
import { YieldGauge } from "../components/Gauges";
import { SEO } from "../components/SEO";

export const Process = () => {
  return (
    <div className="pt-20">
      <SEO 
        title="Sustainable Mushroom Cultivation Process - Shroom Agritech"
        description="Discover Shroom Agritech's 6-phase scientific cultivation process for premium white button mushrooms in Jalaun. From substrate science to precision harvesting."
        keywords="mushroom cultivation process Jalaun, Agaricus bisporus farming UP, mushroom substrate pasteurization, climate controlled mushroom farming"
      />
      {/* Hero Section */}
      <header className="relative pt-20 pb-16 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-1/2"
          >
            <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs mb-4">Precision Button Mushroom Farming</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface mb-6 leading-[1.1]">
              The Science of <span className="text-primary italic">Agaricus</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-lg mb-8 leading-relaxed">
              Specializing in premium white button mushrooms (Agaricus bisporus). Discover our controlled 6-phase cultivation process in the heart of Jalaun, Uttar Pradesh.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-primary">365</span>
                <span className="text-xs font-semibold text-on-surface-variant/60 uppercase tracking-tighter">Days Year-Round</span>
              </div>
              <div className="w-px h-12 bg-outline-variant/30"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-primary">100%</span>
                <span className="text-xs font-semibold text-on-surface-variant/60 uppercase tracking-tighter">Specific Substrate</span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://picsum.photos/seed/process-hero/800/600" 
                alt="Facility"
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs border border-outline-variant/10">
              <p className="text-sm italic text-on-surface-variant">"Our button mushroom facility in Jalaun sets the standard for high-yield white mushroom production."</p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Substrate Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="w-full md:w-5/12 sticky top-32">
              <h2 className="text-4xl font-bold text-on-surface mb-6">Phase I & II: The Specialized Substrate</h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                Button mushrooms require a highly specific fermented compost. Our 21-day Phase I and Phase II pasteurization process creates the ideal nutritional profile for Agaricus mycelium to thrive while eliminating competitors.
              </p>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="text-primary bg-primary/10 p-2 rounded-lg"><FlaskConical className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-on-surface">Specific Formulation</h4>
                    <p className="text-sm text-on-surface-variant">Wheat straw, poultry manure, and gypsum blended to exact nitrogen levels.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="text-primary bg-primary/10 p-2 rounded-lg"><Thermometer className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-on-surface">Pasteurization Tunnels</h4>
                    <p className="text-sm text-on-surface-variant">Controlled peak-heat cycles to ensure a pathogen-free growing medium.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="w-full md:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm space-y-4">
                <div className="h-48 w-full bg-surface-container rounded-lg overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/compost-phase1/600/400" 
                    alt="Phase I"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold">Phase I Composting</h3>
                <p className="text-sm text-on-surface-variant">Intensive aerobic fermentation of raw materials in concrete bunkers to build the energy base.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm space-y-4 mt-12 md:mt-0">
                <div className="h-48 w-full bg-surface-container rounded-lg overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/casing-phase2/600/400" 
                    alt="Phase II"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold">Phase II Conditioning</h3>
                <p className="text-sm text-on-surface-variant">Completion of fermentation in tunnels to convert ammonia into microbial protein under precise temperature control.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Efficiency Gauges */}
      <section className="py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-8">
          <div className="bg-surface-container-low rounded-3xl p-12 flex flex-col items-center text-center shadow-sm border border-outline-variant/10">
            <h3 className="text-2xl font-bold mb-2">Agaricus Efficiency</h3>
            <p className="text-on-surface-variant mb-10">Our Jalaun facility optimizes every square meter for maximum button mushroom density.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
              <YieldGauge value={92} label="Biological Efficiency" subLabel="Yield optimization" suffix="%" />
              <YieldGauge value={52} label="Weekly Flushes" subLabel="Continuous harvest" />
              <YieldGauge value={15} label="Button Yield/Wk" subLabel="Tons per week" suffix="T" />
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle Bento Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold mb-4">Button Mushroom Lifecycle</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Precision-managed growth stages for the perfect white button mushroom. Every step is climate-optimized for the Agaricus species.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
            <div className="md:col-span-2 md:row-span-1 bg-surface-container-highest rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative group">
              <div>
                <span className="text-6xl font-black opacity-10 absolute -top-2 -left-2">01</span>
                <h3 className="text-2xl font-bold relative">Spawning</h3>
                <p className="text-on-surface-variant mt-2 max-w-xs">Premium grain spawn is mixed into the cooled Phase II compost to initiate colonization.</p>
              </div>
              <div className="mt-8 rounded-xl overflow-hidden h-40">
                <img 
                  src="https://picsum.photos/seed/spawning/600/400" 
                  alt="Spawning"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="md:col-span-1 md:row-span-1 bg-primary text-white rounded-3xl p-8 flex flex-col justify-center text-center">
              <Layers className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Casing</h3>
              <p className="text-sm opacity-90">Application of a moisture-holding peat and lime layer to induce the fruiting phase.</p>
            </div>
            <div className="md:col-span-1 md:row-span-2 bg-surface-container-low rounded-3xl p-8 flex flex-col relative overflow-hidden">
              <div className="mb-auto">
                <span className="text-6xl font-black opacity-10 absolute -top-2 -right-2">03</span>
                <h3 className="text-2xl font-bold">Pinning</h3>
                <p className="text-on-surface-variant mt-4">Lowering CO2 levels and temperature triggers the emergence of tiny white 'pins'.</p>
              </div>
              <div className="mt-12 flex-1 rounded-2xl overflow-hidden border border-outline-variant/20">
                <img 
                  src="https://picsum.photos/seed/pinning/600/800" 
                  alt="Pinning"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="md:col-span-1 md:row-span-1 bg-surface-container-low border border-outline-variant/20 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-4">Harvesting</h3>
              <p className="text-sm text-on-surface-variant mb-6">Individual white buttons are hand-harvested just before the cap veil opens to ensure peak quality.</p>
              <div className="h-32 rounded-xl overflow-hidden mb-4">
                <img 
                  src="https://picsum.photos/seed/harvesting/600/400" 
                  alt="Harvesting"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-primary/20 flex items-center justify-center">
                  <Hand className="w-4 h-4 text-primary" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-primary/20 flex items-center justify-center">
                  <Verified className="w-4 h-4 text-primary" />
                </div>
              </div>
            </div>
            <div className="md:col-span-2 md:row-span-1 bg-stone-900 text-stone-100 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4">Premium Packaging</h3>
                <p className="text-stone-400 text-sm">Post-harvest cooling to 4°C preserves the snowy white color and firm texture for retailers across India.</p>
              </div>
              <div className="flex-1 h-full min-h-[160px] w-full rounded-2xl overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/quality/600/400" 
                  alt="Packaging"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
