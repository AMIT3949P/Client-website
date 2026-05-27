import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

const services = [
  { num: "SVC_01", icon: "🤖", title: "AI Lab", desc: "Advanced AI tools introducing students from Grade 3 to Grade 12 to Artificial Intelligence, machine learning, and future technologies through hands-on experimentation.", tags: ["Grade 3–12", "Hands-on", "ML & AI"] },
  { num: "SVC_02", icon: "⚙️", title: "Robotics Lab", desc: "Modern equipment for mechanical robotics, 3D printing, 3D pens, and automated circuit design. Students learn through practical innovation and real engineering challenges.", tags: ["3D Printing", "Circuits", "Mechanical"] },
  { num: "SVC_03", icon: "🛸", title: "Tinkering Lab", desc: "Drones, robo cars, 3D printing, 3D pens, automated circuit design — a creative space that sparks curiosity and encourages students to invent freely.", tags: ["Drones", "Robo Cars", "Creative"] },
  { num: "SVC_04", icon: "📣", title: "Advertisement Services", desc: "Complete online & offline marketing — social media videos, Meta ads, Instagram/Facebook/YouTube content, banners, pamphlets, standees, and full social media management.", tags: ["Meta Ads", "Social Media", "Offline"] },
  { num: "SVC_05", icon: "🎤", title: "Personality Dev & English", desc: "Complimentary course improving communication, confidence, leadership, emotional intelligence, and spoken English — bundled free with every AI & Robotics enrollment.", tags: ["FREE", "Confidence", "English"] },
];

const ServicesSection = () => (
  <section id="services" className="relative z-[2] py-[90px] px-[5%]">
    <SectionHeader
      tag="modules.load()"
      title={<>Our <span className="text-primary" style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.4)" }}>Services</span> & Solutions</>}
      description="A complete future-tech ecosystem for students, schools, and parents."
    />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
      {services.map((s, i) => (
        <motion.div
          key={s.num}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <TiltCard
            intensity={12}
            glowColor={i % 2 === 0 ? "174 100% 50%" : "46 100% 50%"}
            className="rounded-xl p-8 cursor-pointer h-full"
          >
            <div
              className="h-full rounded-xl p-8"
              style={{
                background: "hsl(207 72% 8% / 0.8)",
                border: "1px solid hsl(174 100% 50% / 0.1)",
              }}
            >
              <span className="font-mono text-[0.7rem] text-primary tracking-[2px] inline-block mb-3 px-2.5 py-0.5 rounded-sm"
                style={{ border: "1px solid hsl(174 100% 50% / 0.3)" }}>
                {s.num}
              </span>
              <span className="text-[2.4rem] block mb-3">{s.icon}</span>
              <h3 className="font-display text-[0.95rem] font-bold text-foreground mb-3 tracking-[0.5px]">{s.title}</h3>
              <p className="text-muted-foreground text-[0.88rem] leading-relaxed">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {s.tags.map((t) => (
                  <span key={t} className="font-mono text-[0.7rem] text-primary px-2.5 py-0.5 rounded-full tracking-[0.5px]"
                    style={{ background: "hsl(174 100% 50% / 0.08)", border: "1px solid hsl(174 100% 50% / 0.2)" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ServicesSection;
