import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

const beverages = [
  { name: "Soft Drink (By the can)", desc: "Coke, Diet Coke, Sprite, Dr. Pepper, Lemonade", price: "$2.25" },
  { name: "Iced Black Tea or Iced Green Tea", desc: "", price: "$3.25" },
  { name: "Hot Tea (Japanese Green Tea)", desc: "", price: "$2.25" },
  { name: "Perrier", desc: "", price: "$3.25" },
  { name: "Milk (2%)", desc: "", price: "$2.75" },
  { name: "Bottled Water", desc: "", price: "$2.25" },
];

const beers = [
  { name: "Kirin (Premium)", small: "$4.25", large: "$7.50" },
  { name: "Kirin Light", small: "$4.25", large: "$7.50" },
  { name: "Asahi (Super Dry)", small: "$4.25", large: "$7.50" },
  { name: "Sapporo", small: "$4.25", large: "$7.50" },
];

const beersSingle = [
  { name: "Corona Extra", price: "$4.25" },
  { name: "Bud Light", price: "$3.75" },
  { name: "Coors Light", price: "$3.75" },
];

const wines = [
  { name: "House Wine", desc: "Cabernet Sauvignon, Chardonnay, Merlot, White Zinfandel", glass: "$5.35", bottle: null },
  { name: "Japanese Plum Wine", desc: "", glass: "$5.25", bottle: "$17.95" },
  { name: "Kendall Jackson, Chardonnay", desc: "", glass: "$7.75", bottle: "$28.95" },
  { name: "Chateau Ste. Michelle", desc: "Reisling, Washington", glass: "$6.25", bottle: "$23.95" },
  { name: "Beringer, White Zinfandel", desc: "California", glass: "$5.75", bottle: "$19.95" },
  { name: "Ravenswood, Cabernet", desc: "California", glass: "$7.25", bottle: "$26.95" },
  { name: "Red Diamond, Cabernet", desc: "Washington", glass: "$7.25", bottle: "$26.95" },
  { name: "Bogle, Merlot", desc: "Cabernet", glass: "$7.25", bottle: "$26.95" },
];

const sakes = [
  { name: "Hot Sake (Sho Chiku Bai)", small: "$4.75", large: "$7.35" },
  { name: "Cold Sake (Haku Tsuru)", small: "$5.75", large: "$9.95" },
  { name: "Nigori (Creamy Sake)", small: null, large: null, single: "$12.25" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const, delay: i * 0.05 },
  }),
};

export default function DrinksSection() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-4xl sm:text-5xl text-[#121212] tracking-tight mb-12 text-center"
        >
          DRINKS & WINE
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="font-display text-2xl text-[#121212] tracking-wide mb-5 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-[#E64A19] inline-block" />
              BEVERAGES
            </h3>
            <div className="space-y-2">
              {beverages.map((item, i) => (
                <motion.div
                  key={item.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-20px" }}
                  variants={fadeUp}
                >
                  <Card className="border-neutral-100 bg-[#F9F9F9] shadow-none hover:shadow-sm transition-shadow duration-200">
                    <CardContent className="p-4 flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-[#121212] text-sm">{item.name}</h4>
                        {item.desc && <p className="text-xs text-neutral-400 mt-0.5">{item.desc}</p>}
                      </div>
                      <span className="font-bold text-[#E64A19] ml-3 whitespace-nowrap text-sm">{item.price}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl text-[#121212] tracking-wide mb-5 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-[#E64A19] inline-block" />
              BEER
            </h3>
            <div className="space-y-2">
              {beers.map((item, i) => (
                <motion.div
                  key={item.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-20px" }}
                  variants={fadeUp}
                >
                  <Card className="border-neutral-100 bg-[#F9F9F9] shadow-none hover:shadow-sm transition-shadow duration-200">
                    <CardContent className="p-4 flex items-center justify-between">
                      <h4 className="font-semibold text-[#121212] text-sm">{item.name}</h4>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-neutral-400">Small <span className="font-bold text-[#E64A19]">{item.small}</span></span>
                        <span className="text-neutral-400">Large <span className="font-bold text-[#E64A19]">{item.large}</span></span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {beersSingle.map((item, i) => (
                <motion.div
                  key={item.name}
                  custom={beers.length + i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-20px" }}
                  variants={fadeUp}
                >
                  <Card className="border-neutral-100 bg-[#F9F9F9] shadow-none hover:shadow-sm transition-shadow duration-200">
                    <CardContent className="p-4 flex items-center justify-between">
                      <h4 className="font-semibold text-[#121212] text-sm">{item.name}</h4>
                      <span className="font-bold text-[#E64A19] text-sm">{item.price}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-neutral-200" />

        <div className="mb-12">
          <h3 className="font-display text-3xl text-[#121212] tracking-wide mb-6 text-center">
            WINE LIST
          </h3>
          <div className="space-y-2">
            {wines.map((item, i) => (
              <motion.div
                key={item.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-20px" }}
                variants={fadeUp}
              >
                <Card className="border-neutral-100 bg-[#F9F9F9] shadow-none hover:shadow-sm transition-shadow duration-200">
                  <CardContent className="p-4 flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-[#121212] text-sm">{item.name}</h4>
                      {item.desc && <p className="text-xs text-neutral-400 mt-0.5">{item.desc}</p>}
                    </div>
                    <div className="flex items-center gap-5 text-sm ml-4">
                      <span className="text-neutral-400">Glass <span className="font-bold text-[#E64A19]">{item.glass}</span></span>
                      {item.bottle && (
                        <span className="text-neutral-400">Bottle <span className="font-bold text-[#E64A19]">{item.bottle}</span></span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <Separator className="my-10 bg-neutral-200" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-2xl text-[#121212] tracking-wide mb-5 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-[#E64A19] inline-block" />
              SAKE
            </h3>
            <div className="space-y-2">
              {sakes.map((item, i) => (
                <motion.div
                  key={item.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-20px" }}
                  variants={fadeUp}
                >
                  <Card className="border-neutral-100 bg-[#F9F9F9] shadow-none hover:shadow-sm transition-shadow duration-200">
                    <CardContent className="p-4 flex items-center justify-between">
                      <h4 className="font-semibold text-[#121212] text-sm">{item.name}</h4>
                      <div className="flex items-center gap-4 text-sm">
                        {item.small && (
                          <span className="text-neutral-400">Small <span className="font-bold text-[#E64A19]">{item.small}</span></span>
                        )}
                        {item.large && (
                          <span className="text-neutral-400">Large <span className="font-bold text-[#E64A19]">{item.large}</span></span>
                        )}
                        {item.single && (
                          <span className="font-bold text-[#E64A19]">{item.single}</span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl text-[#121212] tracking-wide mb-5 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-[#E64A19] inline-block" />
              PLUM WINE
            </h3>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Card className="border-neutral-100 bg-[#F9F9F9] shadow-none hover:shadow-sm transition-shadow duration-200">
                <CardContent className="p-4 flex items-center justify-between">
                  <h4 className="font-semibold text-[#121212] text-sm">Premium Plum Wine</h4>
                  <div className="flex items-center gap-5 text-sm">
                    <span className="text-neutral-400">Glass <span className="font-bold text-[#E64A19]">$4.95</span></span>
                    <span className="text-neutral-400">Bottle <span className="font-bold text-[#E64A19]">$17.75</span></span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}