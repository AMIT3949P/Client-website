import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

const demos = [
  { num: "2", title: "Days for Students", desc: "Hands-on demo sessions to experience the teaching style, build a mini robot, and learn new skills before enrolling." },
  { num: "1", title: "Day for Parents", desc: "A dedicated parent workshop to understand the programme, curriculum, and how to best support your child's growth journey." },
  { num: "0", title: "Cost — Completely Free", desc: "No charges, no commitments. Experience NextGenie's world-class teaching before you decide to enroll." },
];

const DemoSection = () => (
  <section className="relative z-[2] py-[90px] px-[5%]" style={{ background: "hsl(207 72% 8% / 0.5)" }}>
    <SectionHeader
      tag="demo.run()"
      title={<>Free <span className="text-primary" style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.4)" }}>Demo</span> Classes</>}
    />
    <div className="flex gap-6 justify-center flex-wrap">
      {demos.map((d, i) => (
        <motion.div
          key={d.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
        >
          <TiltCard intensity={18} glowColor={i === 0 ? "174 100% 50%" : i === 1 ? "264 100% 59%" : "46 100% 50%"}>
            <div
              className="w-[280px] text-center rounded-xl p-8"
              style={{
                background: "hsl(207 72% 8% / 0.8)",
                border: "1px solid hsl(174 100% 50% / 0.15)",
              }}
            >
              <span className="font-display text-5xl font-black text-primary block" style={{ textShadow: "var(--glow-cyan)" }}>
                {d.num}
              </span>
              <h4 className="font-display text-[0.85rem] text-foreground my-2">{d.title}</h4>
              <p className="text-muted-foreground text-[0.85rem] leading-relaxed">{d.desc}</p>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  </section>
);

export default DemoSection;
