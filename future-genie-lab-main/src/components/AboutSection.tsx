import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const features = [
  { icon: "🤖", text: "AI Lab for Grade 3 to Grade 12" },
  { icon: "⚙️", text: "Advanced Robotics Lab — 3D Printing & More" },
  { icon: "🛸", text: "Tinkering Lab — Drones, Robo Cars, Circuits" },
  { icon: "🖥️", text: "Interactive Smart Panels for Classrooms" },
  { icon: "🎤", text: "Personality Dev & English Speaking (FREE)" },
  { icon: "🎓", text: "Free 2-Day Demo Classes for Students" },
  { icon: "👨‍👩‍👧", text: "Free Parent Workshop (1 Day)" },
  { icon: "📢", text: "Complete Social Media & Ad Support" },
];

const AboutSection = () => (
  <section id="about" className="relative z-[2] py-[90px] px-[5%]" style={{ background: "hsl(207 72% 8% / 0.6)" }}>
    <SectionHeader
      tag="System.initialize()"
      title={<>What is <span className="text-primary" style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.4)" }}>NextGenie</span>?</>}
    />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1100px] mx-auto items-start">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="rounded-xl p-8 relative overflow-hidden transition-all duration-400 hover:-translate-y-1"
        style={{
          background: "hsl(174 100% 50% / 0.04)",
          border: "1px solid hsl(174 100% 50% / 0.15)",
        }}
      >
        <h3 className="font-display text-base text-primary mb-4 tracking-[1px]">⚡ Our Mission</h3>
        <p className="text-muted-foreground leading-relaxed text-[0.95rem]">
          NextGenie AI Education provides a complete range of educational solutions designed to help students and schools become future-ready. We blend solid theoretical learning with real-world practical application.
        </p>
        <p className="text-muted-foreground leading-relaxed text-[0.95rem] mt-4">
          From Monday to Friday, students attend live AI & Robotics theory classes online. Every Saturday, a trainer visits personally to conduct hands-on sessions — students build real robots, code real projects.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="rounded-xl p-8 relative overflow-hidden transition-all duration-400 hover:-translate-y-1"
        style={{
          background: "hsl(174 100% 50% / 0.04)",
          border: "1px solid hsl(174 100% 50% / 0.15)",
        }}
      >
        <h3 className="font-display text-base text-primary mb-4 tracking-[1px]">🔋 What We Provide</h3>
        <div className="flex flex-col gap-3 mt-4">
          {features.map((f) => (
            <div key={f.text} className="flex items-center gap-2.5 text-foreground text-[0.92rem]">
              <span className="w-7 h-7 flex items-center justify-center rounded text-xs flex-shrink-0 text-primary"
                style={{ background: "hsl(174 100% 50% / 0.1)", border: "1px solid hsl(174 100% 50% / 0.3)" }}>
                {f.icon}
              </span>
              {f.text}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
