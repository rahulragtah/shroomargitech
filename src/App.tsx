import { useState, useEffect } from "react";
import { Navbar, Footer } from "./components/Navigation";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Process } from "./pages/Process";
import { About } from "./pages/About";
import { Training } from "./pages/Training";
import { Contact } from "./pages/Contact";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const renderPage = () => {
    switch (activeTab) {
      case "home":
        return <Home />;
      case "products":
        return <Products />;
      case "process":
        return <Process />;
      case "about":
        return <About />;
      case "training":
        return <Training />;
      case "contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onTabChange={setActiveTab} />
    </div>
  );
}
