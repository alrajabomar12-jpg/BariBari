import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone } from "lucide-react";
import { motion } from "framer-motion";

const infoVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const, delay: i * 0.1 },
  }),
};

export default function Footer() {
  return (
    <footer id="location" className="bg-[#121212] text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-4xl sm:text-5xl tracking-tight mb-4"
        >
          BARI BARI
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-neutral-400 text-sm tracking-widest mb-10"
        >
          JAPANESE STEAK HOUSE
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-neutral-300 text-base max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Premium Japanese teppanyaki dining in the heart of Yorba Linda. Join us for an unforgettable evening of fire, flavor, and culinary theater.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-10 text-neutral-400 text-sm"
        >
          {[
            { icon: MapPin, label: "19677 Yorba Linda Blvd, Yorba Linda, CA 92886" },
            { icon: Clock, label: "Open Daily for Dinner" },
            { icon: Phone, label: "(714) 695-0030" },
          ].map((item, i) => (
            <motion.div key={item.label} custom={i} variants={infoVariants} className="flex items-center gap-2">
              <item.icon className="w-4 h-4 text-[#E64A19]" />
              <span>{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <a href="tel:7146950030">
            <Button className="bg-[#E64A19] hover:bg-[#d14315] text-white font-semibold rounded-md px-10 py-6 h-auto text-base transition-all duration-200 hover:scale-105">
              TAP TO CALL TO ORDER
            </Button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 pt-8 border-t border-neutral-800"
        >
          <p className="text-neutral-600 text-xs">
            &copy; {new Date().getFullYear()} Bari Bari Japanese Steak House. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}