import { motion } from "motion/react";
import { Award, BookOpen, Users, Target, CheckCircle2 } from "lucide-react";
import { SEO } from "../components/SEO";

export const About = () => {
  return (
    <div className="pt-20">
      <SEO 
        title="Our Story & Vision - Shroom Agritech | Leading Mycologists in Jalaun"
        description="Learn about Shroom Agritech's journey, our expert founders Sunil Kunwar and Sailender Singh, and our mission to revolutionize mushroom farming in Jalaun, UP."
        keywords="Shroom Agritech founders, mushroom farming expertise Jalaun, Sunil Kunwar mycologist, Sailender Singh operations, mushroom farming mission"
      />
      {/* Hero Section */}
      <header className="relative py-24 px-8 overflow-hidden bg-stone-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs mb-4">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">
              Pioneering <span className="text-primary italic">Mycology</span> in Jalaun
            </h1>
            <p className="text-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
              Shroom Agritech was born out of a shared passion to transform the agricultural landscape of Jalaun. Our journey began when Sunil Kunwar, a dedicated mycologist, and Sailender Singh, an operations expert, realized the untapped potential of mushroom cultivation in Uttar Pradesh.
            </p>
            <p className="text-on-surface-variant max-w-xl mb-8 leading-relaxed">
              Starting from a small pilot project, we faced the challenges of local climate and traditional farming mindsets. Today, we stand as a beacon of high-tech agriculture, proving that world-class standards can thrive in the heart of rural India.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-bold text-on-surface">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-bold text-on-surface">Organic Standards</span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://picsum.photos/seed/mushroom-farm/800/1000" 
                alt="Mushroom Farm"
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-stone-200 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </header>

      {/* Mission & Vision Section */}
      <section className="py-24 px-8 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-stone-50 p-12 rounded-[3rem] border border-stone-100 relative group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold font-headline mb-6 text-on-surface">Our Mission</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                To revolutionize mushroom cultivation in Uttar Pradesh by providing premium quality fresh mushrooms and scientifically processed substrate, while empowering local farmers through training and technology.
              </p>
              <div className="absolute top-8 right-8 text-stone-200 font-black text-8xl opacity-20 pointer-events-none">01</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-on-surface p-12 rounded-[3rem] text-white relative group"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold font-headline mb-6">Our Vision</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To become India's most trusted and sustainable mushroom cultivation hub, setting benchmarks in quality, innovation, and community-driven agricultural growth.
              </p>
              <div className="absolute top-8 right-8 text-white/5 font-black text-8xl pointer-events-none">02</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Owners Section */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold font-headline mb-4 text-on-surface">Meet the Visionaries</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">The expertise behind Shroom Agritech comes from decades of combined experience in agricultural science and commercial mushroom farming.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 flex flex-col gap-6"
            >
              <div className="w-24 h-24 rounded-2xl bg-stone-100 overflow-hidden flex-shrink-0 border-4 border-white shadow-md">
                <img 
                  src="https://picsum.photos/seed/sunil/300/300" 
                  alt="Sunil Kunwar" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Sunil Kunwar</h3>
                <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Founder & Lead Mycologist</p>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  With over 12 years of experience in specialized substrate production, Sunil has pioneered the Phase II pasteurization techniques used at our Jalaun facility.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 flex flex-col gap-6"
            >
              <div className="w-24 h-24 rounded-2xl bg-stone-100 overflow-hidden flex-shrink-0 border-4 border-white shadow-md">
                <img 
                  src="https://picsum.photos/seed/sailender/300/300" 
                  alt="Sailender Singh" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Sailender Singh</h3>
                <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Co-Founder & Operations Head</p>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Sailender brings 15 years of supply chain expertise. He oversees the farm-to-table logistics that allow us to deliver fresh mushrooms across UP within hours.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 flex flex-col gap-6"
            >
              <div className="w-24 h-24 rounded-2xl bg-stone-100 overflow-hidden flex-shrink-0 border-4 border-white shadow-md">
                <img 
                  src="https://picsum.photos/seed/rahul/300/300" 
                  alt="Rahul Ragtah" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Rahul Ragtah</h3>
                <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Technical Director</p>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Rahul leads the integration of smart sensors and automated climate control systems, ensuring optimal conditions for white button mushroom yields.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 flex flex-col gap-6"
            >
              <div className="w-24 h-24 rounded-2xl bg-stone-100 overflow-hidden flex-shrink-0 border-4 border-white shadow-md">
                <img 
                  src="https://picsum.photos/seed/brijesh/300/300" 
                  alt="Brijesh Kannaujia" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Brijesh Kannaujia</h3>
                <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Quality Control Manager</p>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Brijesh oversees the sterile laboratory environment, managing spawn quality and ensuring that every batch of substrate is free from contaminants.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 flex flex-col gap-6"
            >
              <div className="w-24 h-24 rounded-2xl bg-stone-100 overflow-hidden flex-shrink-0 border-4 border-white shadow-md">
                <img 
                  src="https://picsum.photos/seed/siddharth/300/300" 
                  alt="Siddharth Chaturvedi" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Siddharth Chaturvedi</h3>
                <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Farmer Outreach Lead</p>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Siddharth bridges the gap with the local farming community, heading our training programs and expanding the network of growers in Jalaun.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience & Certifications */}
      <section className="py-24 bg-on-surface text-white px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-bold font-headline mb-8">A Legacy of Excellence</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/20">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Academic Foundation</h4>
                    <p className="text-white/60 text-sm leading-relaxed">Our methods are rooted in rigorous research and academic partnerships with leading agricultural universities in India.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/20">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Community Impact</h4>
                    <p className="text-white/60 text-sm leading-relaxed">We have trained over 500 local farmers in Jalaun on sustainable mushroom cultivation techniques, creating a thriving local ecosystem.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/20">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Precision Growing</h4>
                    <p className="text-white/60 text-sm leading-relaxed">Our climate-controlled grow rooms use automated sensors to maintain perfect humidity and CO2 levels 24/7.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-3xl p-12 border border-white/10 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-10 text-center">Our Certifications</h3>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-4xl font-bold text-primary mb-2">ISO</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/40">9001:2015</div>
                  <div className="text-[10px] mt-2 text-white/60">Quality Management</div>
                </div>
                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-4xl font-bold text-primary mb-2">FSSAI</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/40">Certified</div>
                  <div className="text-[10px] mt-2 text-white/60">Food Safety Standards</div>
                </div>
                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-4xl font-bold text-primary mb-2">APEDA</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/40">Registered</div>
                  <div className="text-[10px] mt-2 text-white/60">Export Quality</div>
                </div>
                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-4xl font-bold text-primary mb-2">MSME</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/40">Registered</div>
                  <div className="text-[10px] mt-2 text-white/60">Govt of India</div>
                </div>
              </div>
              
              <div className="mt-12 pt-12 border-t border-white/10">
                <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40 mb-6 text-center">Supported By</h4>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                  <div className="flex items-center gap-4 bg-white/5 px-6 py-4 rounded-2xl border border-white/10 w-full sm:w-auto">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">PNB</div>
                    <div>
                      <p className="text-xs font-bold">Funded by</p>
                      <p className="text-[10px] text-white/60">Punjab National Bank</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 px-6 py-4 rounded-2xl border border-white/10 w-full sm:w-auto">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">NHB</div>
                    <div>
                      <p className="text-xs font-bold">Subsidy by</p>
                      <p className="text-[10px] text-white/60">National Horticulture Board</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 px-8 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 block">Our Impact</span>
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-8 text-on-surface">Nourishing Communities, Empowering Growers.</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-12">
            We believe that sustainable agriculture is the key to a healthier future. By providing both the final product and the foundation (substrate), we ensure the entire mushroom lifecycle is handled with care and expertise in Jalaun.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
      </section>
    </div>
  );
};
