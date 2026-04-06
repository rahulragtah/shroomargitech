import { motion } from "motion/react";
import { Mail, Phone, MapPin, Verified } from "lucide-react";

interface NavItem {
  label: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "Products", id: "products" },
  { label: "About", id: "about" },
  { label: "Training", id: "training" },
  { label: "Our Process", id: "process" },
  { label: "Contact", id: "contact" },
];

export const Navbar = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (id: string) => void }) => {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange("home")}>
          <img
            alt="Shroom Agritech Logo"
            className="h-10 w-auto rounded-lg"
            src="https://picsum.photos/seed/shroom-logo/200/200"
          />
        </div>
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`font-headline font-medium transition-colors relative py-1 ${
                activeTab === item.id
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"
                />
              )}
            </button>
          ))}
        </div>
        <button className="organic-gradient text-white px-6 py-2.5 rounded-xl font-bold font-headline active:scale-95 duration-200 shadow-lg shadow-primary/20">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export const Footer = ({ onTabChange }: { onTabChange: (id: string) => void }) => {
  return (
    <footer className="bg-stone-100 py-12 px-8 border-t border-stone-200">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
        <div className="col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <img
              alt="Shroom Agritech Logo"
              className="h-10 w-auto rounded-lg"
              src="https://picsum.photos/seed/shroom-logo/200/200"
            />
          </div>
          <p className="text-stone-500 text-sm leading-relaxed">
            Premium white button mushroom production and substrate excellence based in Jalaun, Uttar Pradesh.
          </p>
        </div>
        <div>
          <h5 className="text-primary font-bold mb-6 font-headline">Quick Links</h5>
          <ul className="space-y-4">
            <li><button onClick={() => onTabChange("training")} className="text-stone-500 hover:text-primary text-sm transition-all">Training Program</button></li>
            <li><button onClick={() => onTabChange("process")} className="text-stone-500 hover:text-primary text-sm transition-all">Cultivation Guide</button></li>
            <li><button onClick={() => onTabChange("products")} className="text-stone-500 hover:text-primary text-sm transition-all">Sustainability Report</button></li>
            <li><button onClick={() => onTabChange("contact")} className="text-stone-500 hover:text-primary text-sm transition-all">Jalaun Facility</button></li>
          </ul>
        </div>
        <div className="md:col-span-2 bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-stone-200/50 shadow-sm">
          <h5 className="text-primary font-bold mb-8 font-headline flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            Contact Details
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="group">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Email Address</p>
                <a href="mailto:shroomagritech@gmail.com" className="flex items-center gap-3 text-stone-600 hover:text-primary transition-all group-hover:translate-x-1 duration-300">
                  <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium">shroomagritech@gmail.com</span>
                </a>
              </div>
              <div className="pt-6 border-t border-stone-200/50">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">GST Number</p>
                <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-xl border border-primary/10 w-fit">
                  <Verified className="w-4 h-4 text-primary" />
                  <span className="text-xs font-mono font-bold text-primary">09AFQFS0408D1Z0</span>
                </div>
              </div>
            </div>
            <div className="group">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Phone Numbers</p>
              <div className="space-y-3">
                {[ "8417058665", "7838055426", "9968575557" ].map((num) => (
                  <a key={num} href={`tel:${num}`} className="flex items-center gap-3 text-stone-600 hover:text-primary transition-all group-hover:translate-x-1 duration-300">
                    <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium">{num}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-stone-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-8 order-2 md:order-1">
          <a href="#" className="text-stone-400 hover:text-primary text-[10px] transition-all uppercase tracking-widest font-bold">Privacy Policy</a>
          <a href="#" className="text-stone-400 hover:text-primary text-[10px] transition-all uppercase tracking-widest font-bold">Terms of Service</a>
        </div>
        <p className="text-stone-500 text-xs order-1 md:order-2">
          © 2026 Shroom Agritech Jalaun. Funded by Punjab National Bank | Subsidy by NHB.
        </p>
      </div>
    </footer>
  );
};
