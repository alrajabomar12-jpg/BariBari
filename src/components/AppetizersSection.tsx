import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

const appetizers = [
  { name: "Yakitori (2 pieces)", desc: "Bite sized chicken with homemade teriyaki sauce", price: "$5.25" },
  { name: "Egg Roll (4 pieces)", desc: "Served with apricot sauce", price: "$5.25" },
  { name: "Gyoza (6 pieces)", desc: "Fried dumpling served with gyoza sauce", price: "$5.25" },
  { name: "Soft Shell Crab", desc: "Deep fried crab sprinkled with ponzu sauce", price: "$9.75" },
  { name: "Soy Beans (Edamame)", desc: "Boiled soy beans", price: "$4.75" },
  { name: "California Roll (8 pieces)", desc: "", price: "$7.25" },
  { name: "Soft Shell Crab Roll (8 pieces)", desc: "", price: "$9.75" },
  { name: "Crunchy Roll (8 pieces)", desc: "", price: "$9.75" },
  { name: "Spicy Tuna Roll (8 pieces)", desc: "", price: "$8.35" },
];

const teppanSides = [
  { name: "Shrimp", price: "$8.95" },
  { name: "Scallop", price: "$14.25" },
  { name: "Calamari", price: "$9.25" },
  { name: "Fried Garlic", price: "$1.95" },
  { name: "Fried Rice", price: "$4.75" },
  { name: "Vegetables", price: "$4.75" },
  { name: "Teriyaki Sauce", price: "$0.35" },
  { name: "Steam Rice", price: "$2.25" },
];

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const, delay: i * 0.05 },
  }),
};

const sideVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const, delay: i * 0.05 },
  }),
};

export default function AppetizersSection() {
  return (
    <section className="bg-[#F9F9F9] py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-4xl sm:text-5xl text-[#121212] tracking-tight mb-12 text-center"
        >
          APPETIZERS & SIDES
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="font-display text-2xl text-[#121212] tracking-wide mb-5 flex items-center gap-2"
            >
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-0.5 bg-[#E64A19] inline-block"
              />
              APPETIZERS
            </motion.h3>
            <div className="space-y-3">
              {appetizers.map((item, i) => (
                <motion.div
                  key={item.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-20px" }}
                  variants={itemVariants}
                  whileHover={{ x: 4, transition: { duration: 0.15 } }}
                >
                  <Card className="border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-4 flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-[#121212] text-sm">{item.name}</h4>
                        {item.desc && (
                          <p className="text-xs text-neutral-400 mt-0.5">{item.desc}</p>
                        )}
                      </div>
                      <span className="font-bold text-[#E64A19] ml-3 whitespace-nowrap text-sm">{item.price}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="font-display text-2xl text-[#121212] tracking-wide mb-5 flex items-center gap-2"
            >
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-0.5 bg-[#E64A19] inline-block"
              />
              TEPPAN SIDE ORDERS
            </motion.h3>
            <div className="space-y-3">
              {teppanSides.map((item, i) => (
                <motion.div
                  key={item.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-20px" }}
                  variants={sideVariants}
                  whileHover={{ x: 4, transition: { duration: 0.15 } }}
                >
                  <Card className="border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-4 flex items-center justify-between">
                      <h4 className="font-semibold text-[#121212] text-sm">{item.name}</h4>
                      <span className="font-bold text-[#E64A19] ml-3 whitespace-nowrap text-sm">{item.price}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Separator className="my-6 bg-neutral-200" />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center"
            >
              <p className="text-xs text-neutral-400">
                All side order prices are for dine-in only and cannot be ordered separately for takeout.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}