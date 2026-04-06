import { motion } from "motion/react";
import { ProductCard, CompostFeaturedCard } from "../components/ProductCards";
import { CircularGauge } from "../components/Gauges";
import { SEO } from "../components/SEO";

const freshMushrooms = [
  {
    title: "Premium White Button",
    description: "Our flagship variety. Firm, snowy white caps with a mild, earthy flavor. Harvested daily in Jalaun for maximum freshness.",
    image: "https://picsum.photos/seed/fresh-mushroom/600/800"
  },
  {
    title: "Bulk Catering Pack",
    description: "5kg bulk crates designed for hotels and restaurants. Consistent sizing and high density for professional culinary use.",
    image: "https://picsum.photos/seed/bulk-mushroom/600/800"
  },
  {
    title: "Sliced Gourmet Tray",
    description: "Pre-washed and precision-sliced white buttons. Ready for the pan, maintaining texture and color during cooking.",
    image: "https://picsum.photos/seed/sliced-mushroom/600/800"
  }
];

const compostProducts = [
  {
    title: "Elite Myco-Substrate",
    description: "Phase II pasteurized compost optimized for Agaricus bisporus. High nitrogen content with balanced microbial activity.",
    image: "https://picsum.photos/seed/substrate-1/600/800"
  },
  {
    title: "Casing Soil Mix",
    description: "A specialized blend of peat, lime, and coco-peat. High water-holding capacity to induce uniform pinning.",
    image: "https://picsum.photos/seed/casing-soil/600/800"
  },
  {
    title: "Fortified Bulk Sack",
    description: "Large 50kg sacks of our premium substrate for commercial growers. Fortified with essential minerals for higher yields.",
    image: "https://picsum.photos/seed/substrate-2/600/800"
  }
];

export const Products = () => {
  return (
    <div className="pt-20">
      <SEO 
        title="Fresh White Button Mushrooms & High-Quality Compost - Shroom Agritech"
        description="Explore Shroom Agritech's range of fresh white button mushrooms and specialized cultivation substrates. Harvested daily in Jalaun, UP for peak freshness."
        keywords="fresh white button mushrooms Jalaun, mushroom compost Uttar Pradesh, mushroom substrate Jalaun, wholesale mushrooms UP, Shroom Agritech products"
      />
      {/* Hero Section */}
      <header className="relative pt-20 pb-16 px-8 overflow-hidden bg-surface-container-low">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-1/2"
          >
            <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs mb-4">The Shroom Agritech Catalog</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface mb-6 leading-[1.1]">
              Premium <span className="text-primary italic">Yields</span>, Proven Quality
            </h1>
            <p className="text-lg text-on-surface-variant max-w-lg mb-8 leading-relaxed">
              From our high-tech grow rooms in Jalaun to your kitchen or farm. Explore our range of fresh white button mushrooms and specialized cultivation substrates.
            </p>
            <div className="flex gap-4">
              <button className="organic-gradient text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all">
                Order Fresh
              </button>
              <button className="bg-white border border-outline-variant text-on-surface px-8 py-3 rounded-xl font-bold hover:bg-surface-container transition-all">
                Bulk Substrate
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full md:w-1/2"
          >
            <div className="aspect-square rounded-full overflow-hidden border-[16px] border-white shadow-2xl relative">
              <img 
                src="https://picsum.photos/seed/products-hero/800/800" 
                alt="Products"
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Fresh Mushrooms Section */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold font-headline mb-4">Fresh Mushrooms</h2>
              <p className="text-on-surface-variant max-w-xl">Harvested daily at 4:00 AM in Jalaun. Our white button mushrooms are cooled immediately to maintain peak firmness and snowy color.</p>
            </div>
            <div className="flex gap-2 bg-surface-container-low p-1 rounded-lg">
              <button className="px-4 py-2 bg-white shadow-sm rounded-md text-sm font-bold text-primary">Retail</button>
              <button className="px-4 py-2 text-sm font-bold text-on-surface-variant">Wholesale</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {freshMushrooms.map((product, i) => (
              <ProductCard key={i} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Cultivation Reliability Gauge */}
      <section className="py-24 bg-surface-container">
        <div className="max-w-4xl mx-auto px-8">
          <div className="bg-white rounded-3xl p-12 flex flex-col md:flex-row items-center gap-12 shadow-sm border border-outline-variant/10">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-4">Cultivation Reliability</h3>
              <p className="text-on-surface-variant mb-6">Our substrate is tested for optimal moisture, pH, and nitrogen levels to ensure consistent yields for our partner growers.</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <span className="px-3 py-1 bg-surface-container-highest rounded-full text-xs font-bold text-primary">ISO 9001:2015</span>
                <span className="px-3 py-1 bg-surface-container-highest rounded-full text-xs font-bold text-primary">Organic Certified</span>
              </div>
            </div>
            <div className="flex-1">
              <CircularGauge percentage={98} label="Success Rate" subLabel="Crop consistency" />
            </div>
          </div>
        </div>
      </section>

      {/* Compost Section */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-headline mb-4">High-Quality Compost</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">The foundation of every successful mushroom farm. We supply pasteurized, spawn-ready substrate to growers across Uttar Pradesh.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {compostProducts.map((product, i) => (
              <ProductCard key={i} {...product} />
            ))}
          </div>
          <CompostFeaturedCard 
            title="Custom Substrate Formulation"
            description="Need a specific nitrogen-to-carbon ratio? Our Jalaun facility can formulate custom substrate batches for large-scale commercial operations."
            image="https://picsum.photos/seed/custom-substrate/800/600"
            features={[
              "Precision Pasteurization",
              "Pathogen-Free Guarantee",
              "Optimized Mycelium Growth",
              "Jalaun-Sourced Raw Materials"
            ]}
          />
        </div>
      </section>
    </div>
  );
};
