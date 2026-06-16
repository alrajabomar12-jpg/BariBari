import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

const entrees = [
  { name: "Chicken", price: "$22.75", kids: "$17.75" },
  { name: "Beef Teriyaki", price: "$28.95", kids: "$20.95" },
  { name: "New York Steak", price: "$30.75", kids: "$22.75" },
  { name: "Filet Mignon", price: "$33.75", kids: "$25.75" },
  { name: "Shrimp", price: "$29.75", kids: "$21.75" },
  { name: "Scallops", price: "$32.75", kids: "$25.75" },
  { name: "Calamari", price: "$28.75", kids: "$20.25" },
  { name: "Halibut", price: "$36.75", kids: "$27.75" },
  { name: "Lobster", price: "$41.95", kids: "$33.75" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const, delay: i * 0.06 },
  }),
};

export default function EntreesSection() {
  return (
    <section id="menu" className="bg-[#F9F9F9] py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl sm:text-5xl text-[#121212] tracking-tight mb-3">
            DINNER ENTREES
          </h2>
          <p className="text-neutral-500 text-base">
            Served with soup, salad, 3pc shrimp, grilled vegetables, and fried rice.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {entrees.map((item, i) => (
            <motion.div
              key={item.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={cardVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
            >
              <Card className="border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-[#121212] text-base">{item.name}</h3>
                    <span className="font-bold text-[#E64A19] text-lg ml-2 whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Kids Meal (under 11): {item.kids}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Separator className="my-10 bg-neutral-200" />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Card className="border-[#E64A19]/30 bg-gradient-to-r from-[#FFF5F0] to-white shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 sm:p-8 text-center">
              <Badge className="bg-[#E64A19] hover:bg-[#E64A19] text-white mb-3 px-4 py-1 text-sm font-semibold rounded-full">
                HOUSE SPECIAL
              </Badge>
              <h3 className="font-display text-3xl sm:text-4xl text-[#121212] tracking-tight mb-2">
                SEA FOOD COMBO
              </h3>
              <p className="text-neutral-600 text-lg mb-1">
                Lobster, Shrimp, and Scallops
              </p>
              <p className="text-[#E64A19] font-bold text-3xl">$41.95</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}