import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Verified } from "lucide-react";
import { SEO } from "../components/SEO";

export const Contact = () => {
  return (
    <div className="pt-20">
      <SEO 
        title="Contact Shroom Agritech - Inquire about Mushrooms & Training in Jalaun"
        description="Get in touch with Shroom Agritech in Jalaun, UP. Contact us for wholesale white button mushroom inquiries, substrate purchases, or training program details."
        keywords="contact Shroom Agritech Jalaun, mushroom wholesale inquiry UP, mushroom substrate purchase India, Jalaun agritech contact"
      />
      {/* Hero Section */}
      <header className="relative pt-20 pb-16 px-8 overflow-hidden bg-on-surface text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full md:w-1/2"
          >
            <span className="inline-block text-primary-container font-bold tracking-widest uppercase text-xs mb-4">Connect With Jalaun's Best</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Let's Grow <br/><span className="text-primary-container italic">Together</span>
            </h1>
            <p className="text-lg text-surface-container-highest max-w-lg mb-8 opacity-80 leading-relaxed">
              Whether you're looking for fresh wholesale button mushrooms or premium cultivation substrate, our team in Jalaun is ready to assist.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full md:w-1/2"
          >
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl">
              <div className="grid grid-cols-1 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary-container" />
                  </div>
                  <div>
                    <p className="text-xs text-surface-container-highest opacity-60 uppercase font-bold tracking-widest">Call Us</p>
                    <div className="flex flex-col">
                      <a href="tel:8417058665" className="text-lg font-bold hover:text-primary-container transition-colors">8417058665</a>
                      <a href="tel:7838055426" className="text-lg font-bold hover:text-primary-container transition-colors">7838055426</a>
                      <a href="tel:9968575557" className="text-lg font-bold hover:text-primary-container transition-colors">9968575557</a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary-container" />
                  </div>
                  <div>
                    <p className="text-xs text-surface-container-highest opacity-60 uppercase font-bold tracking-widest">Email Us</p>
                    <a href="mailto:shroomagritech@gmail.com" className="text-lg font-bold hover:text-primary-container transition-colors">shroomagritech@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-container" />
                  </div>
                  <div>
                    <p className="text-xs text-surface-container-highest opacity-60 uppercase font-bold tracking-widest">Visit Facility</p>
                    <p className="text-sm font-bold leading-tight">MOUZA PARTAPPURA, KHASRA NO. 593, NEAR KANHAIYA LAL MEMORIAL INTER COLLEGE, JALAUN (UP)</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-1/2"></div>
      </header>

      {/* Main Content */}
      <section className="py-16 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Form & Secondary Info */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-outline-variant/10">
              <h2 className="text-3xl font-bold font-headline mb-8">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-surface-container-low border border-outline-variant/20 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 bg-surface-container-low border border-outline-variant/20 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Subject</label>
                  <select className="w-full px-6 py-4 bg-surface-container-low border border-outline-variant/20 rounded-xl focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option>Wholesale Inquiry</option>
                    <option>Substrate Purchase</option>
                    <option>Facility Visit</option>
                    <option>General Question</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Message</label>
                  <textarea 
                    rows={5}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-6 py-4 bg-surface-container-low border border-outline-variant/20 rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="w-full organic-gradient text-white py-5 rounded-xl font-bold font-headline text-lg flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10">
                <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-3">
                  <Verified className="w-5 h-5 text-primary" />
                  Registration
                </h3>
                <div className="space-y-2">
                  <p className="text-xs text-on-surface-variant uppercase font-bold tracking-widest">GST Number</p>
                  <p className="text-xl font-mono font-bold text-primary">09AFQFS0408D1Z0</p>
                </div>
              </div>

              <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10">
                <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  Farm Address
                </h3>
                <p className="text-on-surface-variant text-sm font-medium leading-relaxed">
                  MOUZA PARTAPPURA, KHASRA NO. 593,<br/>
                  NEAR KANHAIYA LAL MEMORIAL INTER COLLEGE,<br/>
                  JALAUN (UP)
                </p>
              </div>
            </div>
          </div>

          {/* Info & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10">
              <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                Operational Hours
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-outline-variant/20">
                  <span className="text-on-surface-variant">Monday - Saturday</span>
                  <span className="font-bold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant">Wholesale Loading</span>
                  <span className="font-bold">4:00 AM - 7:00 AM</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10">
              <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-primary" />
                Live Support
              </h3>
              <p className="text-on-surface-variant text-sm mb-6">Need immediate assistance? Our Jalaun support team is available on WhatsApp.</p>
              <button className="w-full py-4 bg-[#25D366] text-white rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-green-500/20 active:scale-95 transition-all">
                Chat on WhatsApp
              </button>
            </div>

            <div className="aspect-square rounded-3xl overflow-hidden shadow-sm border border-outline-variant/10 relative group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1He2zDbiFg0nmewAL001g9cRYiloigSIAbMDXpyrcNBnT9NTCJnDMkMgQuNnfkqebONCVW-0h5-MWU6ieufvvQMLQN8TdFwiBkh4JyTwy8qgS1kwQ_36INpl5UtNafWBgwyqXIxA0wJpWb8uyeUXb1yLnu25kfhKU52W9XOqTaKxsX--BdSn1q3C_hTUGnAA7T80zMYF1VnQ7MGuTiPZKdEyLWv9fc9BLuqxzbuw6OBJqO5zbiSUkOYRcLs2LoQUU6wOgYS6G3OzS" 
                alt="Location Map"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
