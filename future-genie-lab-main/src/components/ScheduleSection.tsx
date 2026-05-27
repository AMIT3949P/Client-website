import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const schedule = [
  { day: "Monday", type: "Theoretical", badge: "t", details: "AI & Robotics concepts, lectures & assignments", location: "Online App" },
  { day: "Tuesday", type: "Theoretical", badge: "t", details: "AI & Robotics concepts, lectures & assignments", location: "Online App" },
  { day: "Wednesday", type: "Theoretical", badge: "t", details: "AI & Robotics concepts, lectures & assignments", location: "Online App" },
  { day: "Thursday", type: "Theoretical", badge: "t", details: "AI & Robotics concepts, lectures & assignments", location: "Online App" },
  { day: "Friday", type: "Theoretical", badge: "t", details: "AI & Robotics + weekly recap session", location: "Online App" },
  { day: "Saturday", type: "Practical 🤖", badge: "p", details: "Hands-on robot building, coding & project implementation with trainer", location: "Society Club House" },
  { day: "Sunday", type: "Rest Day", badge: "r", details: "No classes — review & recharge", location: "—" },
];

const badgeClass: Record<string, string> = {
  t: "bg-[hsl(174_100%_50%/0.12)] text-primary border border-[hsl(174_100%_50%/0.3)]",
  p: "bg-[hsl(46_100%_50%/0.12)] text-gold border border-[hsl(46_100%_50%/0.3)]",
  r: "bg-[hsl(120_40%_50%/0.1)] text-[#7ddf7d] border border-[hsl(120_40%_50%/0.3)]",
};

const ScheduleSection = () => (
  <section id="schedule" className="relative z-[2] py-[90px] px-[5%]" style={{ background: "hsl(207 72% 8% / 0.5)" }}>
    <SectionHeader
      tag="schedule.get(weekly)"
      title={<>Daily Class <span className="text-primary" style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.4)" }}>Schedule</span></>}
    />
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="overflow-x-auto max-w-[950px] mx-auto"
    >
      <table className="w-full border-collapse">
        <thead>
          <tr style={{ background: "linear-gradient(90deg, hsl(174 100% 50% / 0.15), hsl(264 100% 59% / 0.1))" }}>
            {["Day", "Session", "Details", "Location"].map((h) => (
              <th key={h} className="px-5 py-4 text-left font-display text-[0.72rem] text-primary tracking-[2px] uppercase">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {schedule.map((s) => (
            <tr key={s.day} className="transition-colors duration-200 hover:bg-[hsl(174_100%_50%/0.04)]"
              style={{ borderBottom: "1px solid hsl(174 100% 50% / 0.07)" }}>
              <td className="px-5 py-4 font-display text-[0.8rem] text-gold">{s.day}</td>
              <td className="px-5 py-4">
                <span className={`inline-block px-3.5 py-1 rounded-full text-[0.72rem] font-bold font-mono ${badgeClass[s.badge]}`}>
                  {s.type}
                </span>
              </td>
              <td className="px-5 py-4 text-[0.92rem] text-foreground">{s.details}</td>
              <td className="px-5 py-4 text-[0.92rem] text-foreground">{s.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  </section>
);

export default ScheduleSection;
