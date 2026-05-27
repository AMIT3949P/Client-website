import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const foundation = [
  "Introduction to AI & Robotics", "Computer Basics", "Programming Basics",
  "Scratch Programming", "Sensors Intro", "Actuators Intro",
  "Basic Electronics", "Analog vs Digital", "Mini Project 1 🏆",
];

const core = [
  "Python Basics", "Variables & Input", "Loops in Python",
  "Servo Motors", "Robot Design Basics", "Ultrasonic Sensor",
  "DC Motors", "Motor Driver", "LCD Display",
  "AI Basics", "AI + Robotics", "IoT Basics",
  "ESP8266 Intro", "Temperature Sensor", "Graphic Designing",
  "Automation Training", "Language & Soft Skills", "Mini Project 2 🏆",
];

const advanced = [
  "Conditionals (if-else)", "Functions in Python", "Lists & Data",
  "Line Follower Robot", "Obstacle Avoiding Robot", "Bluetooth Control",
  "Mobile App Control", "AI Image Recognition", "AI Voice Recognition",
  "IoT Dashboard", "Mini Project 3 🏆", "Advanced Sensors",
  "Data Logging", "Automation Systems", "Robotics Challenges",
  "Machine Learning Basics", "Machine Learning Course", "Model Training", "AI Decision Systems",
  "Project Planning", "Final Project Start 🚀", "Project Development",
  "Project Testing", "Project Improvement", "Final Project Completion",
  "Project Presentation 🎤", "Review & Assessment", "Future of AI & Robotics 🌐",
];

const tabs = [
  { label: "🟢 Foundation W1–W9", data: foundation, startWeek: 1, color: "primary" },
  { label: "🔵 Core W10–W27", data: core, startWeek: 10, color: "accent" },
  { label: "🔴 Advanced W28–W56", data: advanced, startWeek: 28, color: "secondary" },
];

const CoursesSection = () => {
  const [active, setActive] = useState(0);
  const t = tabs[active];

  return (
    <section id="courses" className="relative z-[2] py-[90px] px-[5%]">
      <SectionHeader
        tag="curriculum.load()"
        title={<>52-Week <span className="text-primary" style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.4)" }}>Course</span> Structure</>}
        description="A complete year-long journey — from AI basics to building your own intelligent robots."
      />

      <div className="flex justify-center gap-3 mb-10 flex-wrap">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`font-display text-[0.72rem] font-bold tracking-[2px] uppercase px-7 py-2.5 rounded transition-all duration-300 cursor-pointer border ${
              active === i
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-transparent text-muted-foreground border-muted hover:bg-primary hover:text-primary-foreground hover:border-primary"
            }`}
            style={active === i ? { boxShadow: "var(--glow-cyan)" } : {}}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 max-w-[1100px] mx-auto"
      >
        {t.data.map((item, i) => (
          <div
            key={item}
            className="flex items-center gap-3 rounded-md px-4 py-3 transition-all duration-300 hover:translate-x-1.5 cursor-default"
            style={{
              background: "hsl(207 72% 8% / 0.9)",
              border: "1px solid hsl(174 100% 50% / 0.1)",
            }}
          >
            <span className="font-mono text-[0.7rem] text-primary px-2 py-0.5 rounded-sm min-w-[44px] text-center flex-shrink-0"
              style={{ background: "hsl(174 100% 50% / 0.1)", border: "1px solid hsl(174 100% 50% / 0.25)" }}>
              W{t.startWeek + i}
            </span>
            <span className="text-[0.9rem] text-foreground font-medium">{item}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default CoursesSection;
