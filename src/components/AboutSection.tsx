import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChefHat, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F9F9F9] py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <ChefHat className="text-[#E64A19] w-8 h-8" />
          <h2 className="font-display text-4xl sm:text-5xl text-[#121212] tracking-tight">
            THE TEPPANYAKI EXPERIENCE
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          <Card className="border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-8 sm:p-10">
              <p className="text-neutral-700 text-base sm:text-lg leading-relaxed mb-6">
                All dinner entrees are prepared live by our expert teppanyaki chefs and are served complete with traditional miso soup, house salad, a 3-piece shrimp appetizer, grilled fresh vegetables (onion, zucchini, mushroom, and green cabbage), and signature grilled fried rice with scrambled egg.
              </p>

              <Separator className="my-6 bg-neutral-200" />

              <div className="flex items-center justify-center gap-2 text-[#E64A19]">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-semibold">
                  No sharing please. An 18% gratuity will be added for parties of 6 or more.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}