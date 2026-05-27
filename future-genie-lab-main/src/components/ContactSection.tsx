import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const contactInfo = [
  { icon: "📞", label: "Phone", value: "+91-9259339454\n+91-8630020185" },
  { icon: "📍", label: "Address", value: "Sahastradhara Road, Near Magnolias Apartments, Dehradun" },
  { icon: "🕑", label: "Class Timings", value: "Mon–Fri: Online Theory Classes\nSaturday: 9AM–1PM Practical (In-person)" },
  { icon: "🎓", label: "Demo Classes", value: "Book a FREE 2-day demo anytime — no payment required" },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", grade: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello NextGenie! I'd like to enroll.\nName: ${formData.name}\nPhone: ${formData.phone}\nGrade: ${formData.grade}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/919259339454?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="contact" className="relative z-[2] py-[90px] px-[5%]">
      <SectionHeader
        tag="contact.init()"
        title={<>Contact <span className="text-primary" style={{ textShadow: "0 0 20px hsl(174 100% 50% / 0.4)" }}>NextGenie</span></>}
        description="Ready to give your child the future advantage? Reach out now."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-[1000px] mx-auto items-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="font-display text-base text-primary mb-7 tracking-[1px]">// Get In Touch</h3>
          {contactInfo.map((c) => (
            <div key={c.label} className="flex items-start gap-4 mb-6 group">
              <div className="w-[46px] h-[46px] rounded-lg flex items-center justify-center text-lg flex-shrink-0 transition-all duration-300 group-hover:shadow-[var(--glow-cyan)]"
                style={{ background: "hsl(174 100% 50% / 0.08)", border: "1px solid hsl(174 100% 50% / 0.25)" }}>
                {c.icon}
              </div>
              <div>
                <strong className="block text-foreground text-[0.78rem] tracking-[2px] uppercase mb-0.5">{c.label}</strong>
                <span className="text-muted-foreground text-[0.9rem] leading-relaxed whitespace-pre-line">{c.value}</span>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-2xl p-8"
          style={{
            background: "hsl(207 72% 8% / 0.9)",
            border: "1px solid hsl(174 100% 50% / 0.2)",
          }}
        >
          <h3 className="font-display text-[0.85rem] text-primary mb-7 tracking-[2px]">// Enroll / Enquire</h3>

          {[
            { label: "Student's Name", key: "name", type: "text" },
            { label: "Parent's Phone", key: "phone", type: "tel" },
          ].map((f) => (
            <div key={f.key} className="mb-4">
              <label className="block text-[0.72rem] text-muted-foreground tracking-[2px] uppercase mb-1.5 font-mono">{f.label}</label>
              <input
                type={f.type}
                required
                value={formData[f.key as keyof typeof formData]}
                onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
                className="w-full px-4 py-3 rounded-md text-foreground font-body text-[0.92rem] outline-none transition-all duration-300 focus:border-primary focus:shadow-[0_0_15px_hsl(174_100%_50%/0.12)]"
                style={{
                  background: "hsl(174 100% 50% / 0.04)",
                  border: "1px solid hsl(174 100% 50% / 0.15)",
                }}
              />
            </div>
          ))}

          <div className="mb-4">
            <label className="block text-[0.72rem] text-muted-foreground tracking-[2px] uppercase mb-1.5 font-mono">Grade</label>
            <select
              required
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              className="w-full px-4 py-3 rounded-md text-foreground font-body text-[0.92rem] outline-none transition-all duration-300 focus:border-primary"
              style={{
                background: "hsl(207 72% 8%)",
                border: "1px solid hsl(174 100% 50% / 0.15)",
                color: "hsl(195 60% 88%)",
              }}
            >
              <option value="" style={{ background: "hsl(207 72% 8%)", color: "hsl(195 60% 88%)" }}>Select grade</option>
              {Array.from({ length: 10 }, (_, i) => i + 3).map((g) => (
                <option key={g} value={`Grade ${g}`} style={{ background: "hsl(207 72% 8%)", color: "hsl(195 60% 88%)" }}>Grade {g}</option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-[0.72rem] text-muted-foreground tracking-[2px] uppercase mb-1.5 font-mono">Message</label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-md text-foreground font-body text-[0.92rem] outline-none transition-all duration-300 focus:border-primary resize-y"
              style={{
                background: "hsl(174 100% 50% / 0.04)",
                border: "1px solid hsl(174 100% 50% / 0.15)",
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-md font-display text-[0.78rem] font-bold tracking-[3px] uppercase cursor-pointer transition-all duration-400 hover:-translate-y-0.5 text-foreground relative overflow-hidden"
            style={{
              background: "linear-gradient(90deg, hsl(174 100% 50%), hsl(264 100% 59%))",
              border: "none",
            }}
          >
            <span className="relative z-[1]">🚀 Submit Enrollment</span>
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
