import { motion } from "framer-motion";
import { Suspense } from "react";
import Particles from "./Particles";
import Robot3D from "./Robot3D";

const stats = [
  { num: "52", label: "Week Program" },
  { num: "3", label: "Skill Levels" },
  { num: "₹800", label: "Per Month" },
  { num: "60", label: "% Practical" },
];

const HeroSection = () => (
  <section className="relative z-[2] min-h-screen flex items-center px-[5%] pt-20 pb-16 overflow-hidden">
    <Particles />
    <div className="flex-1 max-w-[650px] relative z-[2]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-primary font-mono text-xs tracking-[2px] mb-6"
        style={{
          background: "hsl(174 100% 50% / 0.07)",
          border: "1px solid hsl(174 100% 50% / 0.3)",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-primary"
          style={{ animation: "dotPulse 1.4s ease infinite", boxShadow: "0 0 8px hsl(174 100% 50%)" }}
        />
        AI · ROBOTICS · FUTURE TECH
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="font-display text-[clamp(2rem,4.5vw,3.8rem)] font-black leading-[1.1] mb-5"
      >
        Shape the{" "}
        <span className="glitch" data-text="Future">
          Future
        </span>{" "}
        with NextGenie
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35 }}
        className="mb-4"
      >
        <div className="typewriter text-base">
          // Empowering Grade 3–12 with AI & Robotics
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-[550px]"
      >
        India's most dynamic AI & Robotics education platform.{" "}
        <span className="text-primary">Hands-on robot building</span>, Python, machine learning, IoT — taught by expert trainers at your doorstep.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="flex gap-4 flex-wrap mb-10"
      >
        <a
          href="#contact"
          className="shine-effect bg-primary text-primary-foreground px-9 py-3.5 rounded-md font-display text-[0.8rem] font-bold tracking-[2px] no-underline transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03]"
          style={{ boxShadow: "var(--glow-cyan)" }}
        >
          🚀 Enroll Now
        </a>
        <a
          href="#courses"
          className="bg-transparent text-foreground px-9 py-3.5 rounded-md font-display text-[0.8rem] font-bold tracking-[2px] no-underline transition-all duration-300 hover:text-gold hover:border-gold"
          style={{ border: "1.5px solid hsl(0 0% 100% / 0.2)" }}
        >
          Explore Courses →
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="flex gap-5 flex-wrap"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="text-center px-5 py-4 rounded-lg transition-all duration-300 hover:border-primary cursor-default"
            style={{
              background: "hsl(174 100% 50% / 0.04)",
              border: "1px solid hsl(174 100% 50% / 0.15)",
            }}
          >
            <span
              className="font-display text-2xl font-black text-primary block"
              style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.5)" }}
            >
              {s.num}
            </span>
            <span className="text-[0.72rem] text-muted-foreground uppercase tracking-[2px] mt-1">
              {s.label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>

    {/* 3D Robot on right */}
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.5 }}
      className="hidden lg:block absolute right-[1%] top-1/2 -translate-y-1/2 z-[2]"
    >
      <Suspense fallback={<div className="w-[420px] h-[520px]" />}>
        <Robot3D />
      </Suspense>
    </motion.div>
  </section>
);

export default HeroSection;
