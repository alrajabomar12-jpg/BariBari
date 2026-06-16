import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const linkVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.35, ease: "easeOut" as const } }),
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: "Home", target: "hero" },
    { label: "About", target: "about" },
    { label: "Menu", target: "menu" },
    { label: "Location", target: "location" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#121212]/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <motion.button
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={() => scrollTo("hero")}
          className="text-white font-display text-xl tracking-wider whitespace-nowrap"
          whileHover={{ scale: 1.03 }}
        >
          BARI BARI
        </motion.button>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
          {links.map((link, i) => (
            <motion.button
              key={link.target}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={linkVariants}
              onClick={() => scrollTo(link.target)}
              className="hover:text-[#E64A19] transition-colors"
              whileHover={{ y: -1 }}
            >
              {link.label}
            </motion.button>
          ))}
        </div>

        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <a href="tel:7146950030">
            <Button className="bg-[#E64A19] hover:bg-[#d14315] text-white font-semibold rounded-md px-5 py-2 h-auto text-sm transition-all duration-200 hover:scale-105">
              CALL TO ORDER
            </Button>
          </a>
        </motion.div>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#121212] border-t border-neutral-800 overflow-hidden"
          >
            <div className="px-4 pb-4 flex flex-col gap-3">
              {links.map((link, i) => (
                <motion.button
                  key={link.target}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.25 }}
                  onClick={() => scrollTo(link.target)}
                  className="text-neutral-300 text-sm font-medium hover:text-[#E64A19] transition-colors text-left"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.25 }}
              >
                <a href="tel:7146950030" className="mt-2 block">
                  <Button className="bg-[#E64A19] hover:bg-[#d14315] text-white font-semibold rounded-md w-full h-auto py-2 text-sm">
                    CALL TO ORDER
                  </Button>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}