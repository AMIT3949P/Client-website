import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

const PricingSection = () => (
  <section id="fees" className="relative z-[2] py-[90px] px-[5%]" style={{ background: "hsl(207 72% 8% / 0.6)" }}>
    <SectionHeader
      tag="pricing.get()"
      title={<>Simple & <span className="text-primary" style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.4)" }}>Affordable</span> Pricing</>}
      description="High-quality AI education — accessible to every family in India."
    />
    <div className="max-w-[500px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <TiltCard intensity={10} glowColor="46 100% 50%">
          <div
            className="rounded-2xl p-10 relative overflow-hidden"
            style={{
              background: "hsl(207 72% 8% / 0.9)",
              border: "1px solid hsl(174 100% 50% / 0.15)",
            }}
          >
            <div className="font-display text-[0.85rem] text-gold tracking-[2px] mb-2">KIT INFORMATION</div>
            <div className="text-[4rem] mb-4">🤖</div>
            <ul className="flex flex-col gap-2.5 list-none">
              {[
                "Robotics kit is not included in course fee",
                "Kit is provided by NextGenie during Saturday practicals",
                "Want to practice at home? Purchase the kit separately",
                "Free 2-day demo classes for students",
                "Free 1-day parent workshop",
                "No hidden charges whatsoever",
              ].map((item, i) => (
                <li key={item} className="flex items-start gap-2 text-muted-foreground text-[0.88rem] leading-relaxed">
                  <span className="flex-shrink-0">{i < 3 ? "⚡" : "★"}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </TiltCard>
      </motion.div>
    </div>
  </section>
);

export default PricingSection;
