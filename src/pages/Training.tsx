import React, { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, Calendar, Users, CheckCircle2, Send, GraduationCap, Microscope, Sprout, TrendingUp } from "lucide-react";
import { SEO } from "../components/SEO";

export const Training = () => {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  return (
    <div className="pt-20">
      <SEO 
        title="Mushroom Cultivation Training Program - Shroom Agritech | Learn from Experts"
        description="Join Shroom Agritech's comprehensive mushroom cultivation training in Jalaun. Master substrate science, climate control, and commercial scaling."
        keywords="mushroom cultivation training Jalaun, learn mushroom farming Uttar Pradesh, mushroom farming workshop India, commercial mushroom cultivation course"
      />
      {/* Hero Section */}
      <header className="relative py-24 px-8 overflow-hidden bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 z-10"
          >
            <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs mb-4">Empowering Future Growers</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Master the Art of <span className="text-primary italic">Mushroom</span> Farming
            </h1>
            <p className="text-lg text-stone-400 max-w-lg mb-8 leading-relaxed">
              Join our comprehensive training program in Jalaun. From substrate science to commercial scaling, learn directly from the experts at Shroom Agritech.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Duration</p>
                  <p className="text-sm font-bold">7-Day Intensive</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Batch Size</p>
                  <p className="text-sm font-bold">Limited to 15</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-white/10">
              <img 
                src="https://picsum.photos/seed/training-hero/800/600" 
                alt="Training Session"
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <div className="flex items-center gap-2 bg-primary px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                  Next Batch: May 15th, 2026
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </header>

      {/* Curriculum Section */}
      <section className="py-24 px-8 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold font-headline mb-4 text-on-surface">Comprehensive Curriculum</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Our program covers every aspect of the mushroom lifecycle, ensuring you have the knowledge to start and scale your own farm.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Microscope, title: "Substrate Science", desc: "Learn the chemistry of Phase I & II pasteurization and nutrient balancing." },
              { icon: Sprout, title: "Spawn & Inoculation", desc: "Master the techniques for clean inoculation and mycelium run management." },
              { icon: GraduationCap, title: "Climate Control", desc: "Understanding humidity, CO2 levels, and temperature for optimal yields." },
              { icon: TrendingUp, title: "Business & Sales", desc: "Marketing strategies, supply chain management, and financial planning." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Info Section */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="w-full lg:w-1/2">
              <h2 className="text-4xl font-bold font-headline mb-8">Register Your Interest</h2>
              <p className="text-on-surface-variant mb-12 text-lg leading-relaxed">
                Fill out the form below to receive the detailed brochure and schedule for our upcoming training batches. Our team will get in touch with you for a brief consultation.
              </p>
              
              <div className="space-y-6">
                {[
                  "Hands-on practical sessions in our Jalaun facility.",
                  "Certification upon successful completion.",
                  "Post-training support for farm setup.",
                  "Access to premium substrate at discounted rates."
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-on-surface font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-stone-100 relative overflow-hidden">
                {formStatus === "success" ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20"
                  >
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Interest Registered!</h3>
                    <p className="text-on-surface-variant">Thank you for your interest. Our training coordinator will contact you shortly.</p>
                    <button 
                      onClick={() => setFormStatus("idle")}
                      className="mt-8 text-primary font-bold hover:underline"
                    >
                      Register another person
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="John Doe"
                          className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Email Address</label>
                        <input 
                          required
                          type="email" 
                          placeholder="john@example.com"
                          className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Phone Number</label>
                        <input 
                          required
                          type="tel" 
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Location</label>
                        <input 
                          required
                          type="text" 
                          placeholder="City, State"
                          className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Experience Level</label>
                      <select className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-primary transition-colors appearance-none">
                        <option>Beginner (No experience)</option>
                        <option>Intermediate (Some knowledge)</option>
                        <option>Professional (Existing grower)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Message / Questions</label>
                      <textarea 
                        rows={4}
                        placeholder="Tell us about your goals..."
                        className="w-full px-6 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-primary transition-colors resize-none"
                      ></textarea>
                    </div>
                    <button 
                      disabled={formStatus === "submitting"}
                      className="w-full organic-gradient text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-70"
                    >
                      {formStatus === "submitting" ? "Registering..." : "Submit Interest"}
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
