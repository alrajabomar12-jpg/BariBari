import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const combos = [
  { pair: "Chicken & Beef Teriyaki", price: "$36.95" },
  { pair: "Chicken & NY Steak", price: "$38.95" },
  { pair: "Chicken & Filet Mignon", price: "$39.95" },
  { pair: "Chicken & Shrimp", price: "$36.95" },
  { pair: "Chicken & Scallops", price: "$39.95" },
  { pair: "Chicken & Calamari", price: "$36.95" },
  { pair: "Chicken & Halibut", price: "$41.95" },
  { pair: "Chicken & Lobster", price: "$45.95" },
  { pair: "Beef Teriyaki & NY Steak", price: "$41.95" },
  { pair: "Beef Teriyaki & Filet Mignon", price: "$45.95" },
  { pair: "Beef Teriyaki & Shrimp", price: "$40.95" },
  { pair: "Beef Teriyaki & Scallops", price: "$43.95" },
  { pair: "Beef Teriyaki & Calamari", price: "$38.95" },
  { pair: "Beef Teriyaki & Halibut", price: "$44.95" },
  { pair: "Beef Teriyaki & Lobster", price: "$48.95" },
  { pair: "NY Steak & Filet Mignon", price: "$46.95" },
  { pair: "NY Steak & Shrimp", price: "$43.95" },
  { pair: "NY Steak & Scallops", price: "$44.95" },
  { pair: "NY Steak & Calamari", price: "$39.95" },
  { pair: "NY Steak & Halibut", price: "$44.95" },
  { pair: "NY Steak & Lobster", price: "$48.95" },
  { pair: "Filet Mignon & Shrimp", price: "$44.95" },
  { pair: "Filet Mignon & Scallops", price: "$46.95" },
  { pair: "Filet Mignon & Calamari", price: "$41.95" },
  { pair: "Filet Mignon & Halibut", price: "$47.95" },
  { pair: "Filet Mignon & Lobster", price: "$52.95" },
  { pair: "Shrimp & Scallops", price: "$41.95" },
  { pair: "Shrimp & Calamari", price: "$39.95" },
  { pair: "Shrimp & Halibut", price: "$41.95" },
  { pair: "Shrimp & Lobster", price: "$46.95" },
  { pair: "Scallops & Calamari", price: "$41.95" },
  { pair: "Scallops & Halibut", price: "$46.95" },
  { pair: "Scallops & Lobster", price: "$52.95" },
  { pair: "Calamari & Halibut", price: "$41.95" },
  { pair: "Calamari & Lobster", price: "$46.95" },
  { pair: "Halibut & Lobster", price: "$53.95" },
];

const comboVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const, delay: i * 0.03 },
  }),
};

export default function CombosSection() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <Badge className="bg-[#E64A19]/10 text-[#E64A19] hover:bg-[#E64A19]/20 mb-3 px-4 py-1 text-sm font-semibold rounded-full border-0">
            BUILD YOUR OWN
          </Badge>
          <h2 className="font-display text-4xl sm:text-5xl text-[#121212] tracking-tight mb-3">
            DINNER COMBINATIONS
          </h2>
          <p className="text-neutral-500 text-base max-w-xl mx-auto">
            Choose any 2 items from the list below to create your custom teppanyaki combination dinner.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {combos.map((combo, i) => (
            <motion.div
              key={combo.pair}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              variants={comboVariants}
              whileHover={{ y: -2, transition: { duration: 0.15 } }}
            >
              <Card className="border-neutral-100 bg-[#F9F9F9] hover:bg-[#FFF5F0] hover:border-[#E64A19]/20 transition-colors duration-200 shadow-none">
                <CardContent className="p-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#121212]">{combo.pair}</span>
                  <span className="font-bold text-[#E64A19] text-base ml-3 whitespace-nowrap">{combo.price}</span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}