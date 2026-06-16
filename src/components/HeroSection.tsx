import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flame } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/hero-bg.jpg)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/70 via-[#121212]/60 to-[#121212]/90" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 text-center py-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 mb-4">
          <motion.div
            animate={{ scale: [1, 1.25, 1], rotate: [0, -5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2 }}
          >
            <Flame className="text-[#E64A19] w-8 h-8" />
          </motion.div>
          <span className="text-[#E64A19] font-display text-xl tracking-widest">BARI BARI</span>
          <motion.div
            animate={{ scale: [1, 1.25, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2, delay: 0.2 }}
          >
            <Flame className="text-[#E64A19] w-8 h-8" />
          </motion.div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-none mb-6"
        >
          THEATRICALLY<br />GRILLED-TO-ORDER
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-neutral-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Experience premium meats, fresh seafood, and an unforgettable live cooking show right at your table in Yorba Linda.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a href="tel:7146950030">
            <Button className="bg-[#E64A19] hover:bg-[#d14315] text-white font-semibold rounded-md px-8 py-6 h-auto text-base transition-all duration-200 hover:scale-105">
              CALL TO PLACE ORDER
            </Button>
          </a>
          <Button
            variant="outline"
            onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
            className="border-[#E64A19] text-[#E64A19] hover:bg-[#E64A19]/10 font-semibold rounded-md px-8 py-6 h-auto text-base transition-all duration-200 hover:scale-105"
          >
            VIEW MENU
          </Button>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3">
          {[
            { label: "Dine-In", active: true },
            { label: "Takeout Available", active: false },
            { label: "No Delivery", active: false },
          ].map((b, i) => (
            <motion.div key={b.label} variants={badgeVariants} custom={i}>
              <Badge
                variant="outline"
                className={
                  b.active
                    ? "border-[#E64A19]/40 text-[#E64A19] bg-[#E64A19]/10 px-4 py-2 text-sm font-medium rounded-full"
                    : "border-neutral-600 text-neutral-300 bg-transparent px-4 py-2 text-sm font-medium rounded-full"
                }
              >
                {b.label}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}