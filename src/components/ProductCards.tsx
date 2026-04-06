import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  category?: string;
  key?: any;
}

export const ProductCard = ({ title, description, image }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl p-4 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 flex flex-col"
    >
      <div className="aspect-[4/5] w-full overflow-hidden rounded-lg mb-6 bg-surface-container-low">
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex-grow px-2">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold font-headline text-on-surface">{title}</h3>
        </div>
        <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>
      <div className="mt-auto px-2 pb-2">
        <button className="w-full py-3 bg-surface-container-highest text-on-surface font-bold rounded-lg group-hover:bg-primary group-hover:text-white transition-all flex items-center justify-center gap-2">
          View Details
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export const CompostFeaturedCard = ({ title, description, image, features }: { title: string, description: string, image: string, features: string[] }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group bg-surface-container-low rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row"
    >
      <div className="md:w-1/2 relative overflow-hidden min-h-[300px]">
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="md:w-1/2 p-8 flex flex-col justify-center">
        <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2">Bestseller</span>
        <h3 className="text-2xl font-bold font-headline mb-4">{title}</h3>
        <p className="text-on-surface-variant mb-8">
          {description}
        </p>
        <div className="flex flex-col gap-4">
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-3 text-sm font-medium">
              <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                <ArrowRight className="w-3 h-3 text-white" />
              </div>
              {feature}
            </div>
          ))}
        </div>
        <button className="mt-10 px-8 py-3 bg-primary text-white font-bold rounded-lg w-fit transition-transform active:scale-95 shadow-md">
          View Details
        </button>
      </div>
    </motion.div>
  );
};
