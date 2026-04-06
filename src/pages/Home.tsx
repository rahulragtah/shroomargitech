import { motion } from "motion/react";
import { Leaf, FlaskConical, Apple, Verified, Truck, Thermometer, Ruler, Quote } from "lucide-react";
import { SEO } from "../components/SEO";

export const Home = () => {
  return (
    <div className="pt-20">
      <SEO 
        title="Shroom Agritech - Premium White Button Mushroom Production in Jalaun, UP"
        description="Shroom Agritech is a leading producer of premium white button mushrooms and high-quality substrate in Jalaun, Uttar Pradesh. Precision-grown with sustainable agritech."
        keywords="white button mushroom production Jalaun, mushroom farming training Uttar Pradesh, premium mushroom substrate Jalaun, agritech excellence Jalaun UP, Shroom Agritech Jalaun"
      />
      {/* Hero Section */}
      <section className="relative min-h-[850px] flex items-center overflow-hidden px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 z-10"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary bg-primary-container/10 rounded-full">
              ESTABLISHED IN JALAUN, UP
            </span>
            <h1 className="font-headline font-extrabold text-5xl md:text-7xl text-on-surface leading-[1.1] mb-6">
              Pioneering <span className="text-primary italic">Sustainable</span> Fungi Culture
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mb-10 leading-relaxed">
              Precision-grown White Button Mushrooms from our high-tech facility in Jalaun. Merging Bundelkhand's agricultural grit with modern agritech for world-class quality.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10">
              <div className="p-6 bg-surface-container-low rounded-xl">
                <div className="text-3xl font-extrabold text-primary mb-1 font-headline">500kg+</div>
                <div className="text-sm font-medium text-on-surface-variant uppercase tracking-wider">Daily Harvest</div>
              </div>
              <div className="p-6 bg-surface-container-low rounded-xl">
                <div className="text-3xl font-extrabold text-primary mb-1 font-headline">2.4 Ton</div>
                <div className="text-sm font-medium text-on-surface-variant uppercase tracking-wider">Yearly Harvest</div>
              </div>
              <div className="hidden md:block p-6 bg-surface-container-low rounded-xl">
                <div className="text-3xl font-extrabold text-primary mb-1 font-headline">100%</div>
                <div className="text-sm font-medium text-on-surface-variant uppercase tracking-wider">Organic Compost</div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl relative">
              <img 
                className="w-full h-full object-cover" 
                src="https://picsum.photos/seed/mushroom-farm/800/1000" 
                alt="Mushroom Farm"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 p-6 bg-white rounded-2xl shadow-xl max-w-[240px] border border-outline-variant/15">
              <p className="text-sm italic font-medium text-on-surface-variant">"The finest white button variety in Jalaun, cultivated with technical precision and local care."</p>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-surface-container-low/50 rounded-l-[5rem]"></div>
      </section>

      {/* Who We Are */}
      <section className="py-24 px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  className="rounded-2xl w-full h-64 object-cover" 
                  src="https://picsum.photos/seed/inspection/600/400" 
                  alt="Inspection"
                  referrerPolicy="no-referrer"
                />
                <div className="bg-primary p-8 rounded-2xl text-white">
                  <Leaf className="w-10 h-10 mb-4" />
                  <h3 className="font-headline font-bold text-xl mb-2">Heritage Meets Tech</h3>
                  <p className="text-sm opacity-90">Proudly rooted in Jalaun's soil, leveraging world-class Agritech innovation.</p>
                </div>
              </div>
              <div className="pt-12 space-y-4">
                <img 
                  className="rounded-2xl w-full h-80 object-cover" 
                  src="https://picsum.photos/seed/growth/600/800" 
                  alt="Growing"
                  referrerPolicy="no-referrer"
                />
                <img 
                  className="rounded-2xl w-full h-48 object-cover" 
                  src="https://picsum.photos/seed/harvest/600/400" 
                  alt="Harvest"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="font-headline font-extrabold text-4xl md:text-5xl text-on-surface mb-8">
              The Confluence of <br/><span className="text-primary">Jalaun Roots and Global Science</span>
            </h2>
            <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
              At Shroom Agritech, we don't just grow mushrooms; we cultivate regional progress. Founded in Jalaun, our journey began with a mission to transform Uttar Pradesh's agricultural landscape through high-yield fungi production and scientific composting.
            </p>
            <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">
              We specialize exclusively in White Button Mushrooms (Agaricus bisporus), utilizing a strictly controlled vertical farming environment that ensures every harvest meets the highest standards for quality, texture, and nutrition.
            </p>
            <div className="flex items-center gap-4">
              <span className="h-[1px] w-12 bg-primary"></span>
              <div>
                <span className="font-headline font-bold uppercase tracking-widest text-primary block mb-1">Our Vision</span>
                <p className="text-on-surface-variant italic">"To make Jalaun the hub of premium white button mushroom production in North India, empowering local communities through smart agriculture."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Spotlight */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="font-headline font-extrabold text-4xl text-on-surface mb-4">White Button Excellence</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Precision-cultivated white button mushrooms harvested daily at peak maturity for maximum shelf-life across Uttar Pradesh and beyond.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <div className="md:col-span-2 lg:col-span-3 bg-white p-8 rounded-3xl border border-outline-variant/10 shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-primary mb-6"><Leaf className="w-10 h-10" /></div>
                <h3 className="font-headline font-bold text-2xl mb-4 text-on-surface">Climate-Controlled Precision</h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">Our automated grow rooms in Jalaun maintain a precise CO2 and humidity balance to produce the firmest white caps in the market.</p>
              </div>
              <img 
                className="rounded-xl h-48 w-full object-cover" 
                src="https://picsum.photos/seed/dashboard/800/400" 
                alt="Dashboard"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-3 bg-primary text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="font-headline font-bold text-4xl mb-4">500-600kg</h3>
                <p className="text-xl opacity-90 font-headline mb-8">Daily Production Capacity</p>
                <p className="opacity-80">Our scalable infrastructure in Jalaun allows us to meet large-scale commercial demand from hotels and distributors without compromising quality.</p>
              </div>
              <div className="absolute -bottom-12 -right-12 opacity-10">
                <Leaf className="w-48 h-48" />
              </div>
            </div>
            <div className="md:col-span-2 lg:col-span-2 bg-surface-container-high p-8 rounded-3xl border border-outline-variant/10">
              <div className="text-primary mb-4"><Leaf className="w-8 h-8" /></div>
              <h4 className="font-headline font-bold text-xl mb-2">Nutritional Grade</h4>
              <p className="text-on-surface-variant text-sm">Rich in Vitamin D and essential minerals, our white button variety is a powerhouse of wellness grown with pure water.</p>
            </div>
            <div className="md:col-span-2 lg:col-span-2 bg-surface-container-high p-8 rounded-3xl border border-outline-variant/10">
              <div className="text-primary mb-4"><Leaf className="w-8 h-8" /></div>
              <h4 className="font-headline font-bold text-xl mb-2">Zero Pesticide</h4>
              <p className="text-on-surface-variant text-sm">Natural climate management ensures a clean, chemical-free product from spawn to harvest.</p>
            </div>
            <div className="md:col-span-4 lg:col-span-2 bg-secondary text-white p-8 rounded-3xl">
              <div className="text-white mb-4"><Truck className="w-8 h-8" /></div>
              <h4 className="font-headline font-bold text-xl mb-2">Local Freshness</h4>
              <p className="text-sm opacity-90 leading-relaxed">Direct farm-to-table logistics ensuring freshness within hours of the morning harvest in Jalaun.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Compost Yard */}
      <section className="py-24 px-8 bg-surface-container">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <img 
              className="rounded-[3rem] shadow-2xl w-full h-[600px] object-cover" 
              src="https://picsum.photos/seed/compost/800/600" 
              alt="Compost Tunnel and Bunker"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:w-1/2">
            <span className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block">The Foundation of Growth</span>
            <h2 className="font-headline font-extrabold text-4xl md:text-5xl text-on-surface mb-8">Specialized Compost Yard in Jalaun</h2>
            <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
              Our state-of-the-art compost yard is the heart of Shroom Agritech. We produce specialized pasteurized substrate, perfectly balanced to foster robust white button mushroom growth.
            </p>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Thermometer className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-xl mb-2">Pasteurization Precision</h4>
                  <p className="text-on-surface-variant">Controlled peak-heat cycles to eliminate pathogens while preserving beneficial microbes for healthy white button growth.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Ruler className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-xl mb-2">Custom Substrate</h4>
                  <p className="text-on-surface-variant">Utilizing local agricultural raw materials from Jalaun to create the perfect medium for Agaricus bisporus.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="font-headline font-extrabold text-4xl text-on-surface mb-4">What Our Partners Say</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Voices from across the agricultural and culinary landscape of Uttar Pradesh.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Kumar",
                role: "Wholesale Distributor, Kanpur",
                quote: "Shroom Agritech provides the most consistent quality of white button mushrooms I've seen in Uttar Pradesh. Their shelf life is exceptional, which is crucial for our distribution network."
              },
              {
                name: "Chef Anita Sharma",
                role: "Executive Chef, Lucknow",
                quote: "The texture and firmness of the mushrooms from Jalaun are perfect for gourmet preparations. It's great to have a world-class facility right here in our region."
              },
              {
                name: "Dr. S.P. Singh",
                role: "Agricultural Consultant",
                quote: "The technical precision at Shroom Agritech's compost yard is a benchmark for modern farming in Bundelkhand. They are truly revolutionizing fungi culture."
              }
            ].map((testimonial, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-outline-variant/10 shadow-sm flex flex-col h-full"
              >
                <div className="text-primary mb-6">
                  <Quote className="w-10 h-10 opacity-20" />
                </div>
                <p className="text-on-surface-variant italic mb-8 flex-grow leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="pt-6 border-t border-outline-variant/10">
                  <h4 className="font-headline font-bold text-lg text-on-surface">{testimonial.name}</h4>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="bg-on-surface text-white rounded-[4rem] p-12 md:p-24 relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-headline font-extrabold text-5xl md:text-6xl mb-8 leading-tight">Rooted in <span className="text-primary-container">Jalaun</span>, Grown for the World.</h2>
              <p className="text-xl text-surface-container-highest mb-12 opacity-90 leading-relaxed">
                Join us in revolutionizing the mushroom landscape of Uttar Pradesh. Whether you're a wholesale distributor or a local gourmet partner, let's grow together from Jalaun.
              </p>
              <div className="flex flex-wrap gap-6">
                <button className="organic-gradient text-white px-10 py-4 rounded-2xl font-bold font-headline text-lg hover:shadow-lg transition-shadow active:scale-95">
                  Partner With Us
                </button>
                <button className="bg-white/10 border border-white/20 text-white px-10 py-4 rounded-2xl font-bold font-headline text-lg hover:bg-white/20 transition-all">
                  View Facility Specs
                </button>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block opacity-40">
              <img 
                className="w-full h-full object-cover" 
                src="https://picsum.photos/seed/map/800/600" 
                alt="Map"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
