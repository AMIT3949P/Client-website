import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const siteKnowledge = `You are NextGenie AI Assistant. Answer questions about NextGenie AI & Robotics Education.

KEY INFO:
- NextGenie offers a 52-week AI & Robotics course for Grades 3-12
- Location: Sahastradhara Road, Near Magnolias Apartments, Dehradun
- Phone: +91-9259339454, +91-8630020185
- Class Timings: Mon–Fri Online Theory, Saturday 9AM–1PM Practical (In-person)
- FREE 2-day demo classes available anytime

COURSE STRUCTURE:
Foundation (W1-W9): Introduction to AI & Robotics, Computer Basics, Programming Basics, Scratch Programming, Sensors, Actuators, Basic Electronics, Analog vs Digital
Core (W10-W27): Python, Servo Motors, Robot Design, Ultrasonic Sensor, DC Motors, Motor Driver, LCD Display, AI Basics, IoT, ESP8266, Graphic Designing, Automation Training, Language & Soft Skills
Advanced (W28-W56): Line Follower Robot, Obstacle Avoiding Robot, Bluetooth/Mobile Control, AI Image/Voice Recognition, IoT Dashboard, Machine Learning, Model Training, AI Decision Systems, Final Project

SERVICES:
- AI Lab: Hands-on AI & ML for Grade 3-12
- Robotics Lab: 3D printing, circuits, mechanical engineering
- Tinkering Lab: Drones, robo cars, creative invention
- Advertisement Services: Social media, Meta ads, offline marketing
- FREE Personality Development & English course with enrollment

PRICING:
- Kit included with enrollment (details on request)
- Contact for current pricing

Be friendly, concise, and helpful. If unsure, suggest contacting via phone or WhatsApp.`;

type Message = { role: "user" | "assistant"; content: string };

const quickReplies: Record<string, string> = {
  "courses": "We offer a 52-week AI & Robotics course divided into 3 phases:\n\n🟢 **Foundation (W1-W9):** AI intro, programming basics, Scratch, sensors, electronics\n🔵 **Core (W10-W27):** Python, robotics, IoT, graphic designing, automation, soft skills\n🔴 **Advanced (W28-W56):** ML, AI recognition, final project, and more!\n\nWould you like details about any specific phase?",
  "pricing": "For current pricing details, please contact us:\n📞 +91-9259339454\n📞 +91-8630020185\n\nWe also offer a FREE 2-day demo class!",
  "demo": "🎓 We offer **FREE 2-day demo classes** anytime — no payment required!\n\nCall us to book:\n📞 +91-9259339454\n📞 +91-8630020185",
  "location": "📍 We're located at **Sahastradhara Road, Near Magnolias Apartments, Dehradun**\n\n🕑 **Timings:**\n- Mon–Fri: Online Theory Classes\n- Saturday: 9AM–1PM Practical (In-person)",
  "contact": "📞 **Phone:** +91-9259339454 / +91-8630020185\n📍 **Address:** Sahastradhara Road, Near Magnolias Apartments, Dehradun\n\nYou can also reach us via WhatsApp!",
  "services": "We offer:\n🤖 **AI Lab** — Hands-on AI & ML\n⚙️ **Robotics Lab** — 3D printing, circuits\n🛸 **Tinkering Lab** — Drones, robo cars\n📣 **Ad Services** — Social media & marketing\n🎤 **FREE Personality Dev & English** with enrollment!",
};

function getQuickReply(input: string): string | null {
  const lower = input.toLowerCase();
  for (const [key, reply] of Object.entries(quickReplies)) {
    if (lower.includes(key)) return reply;
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "👋 Hello! Welcome to **NextGenie AI & Robotics**! How can I help you today?\n\nYou can ask about:\n- 📚 Courses & Curriculum\n- 💰 Pricing\n- 🎓 Free Demo Classes\n- 📍 Location & Timings\n- 🛠️ Our Services";
  }
  if (lower.includes("age") || lower.includes("grade") || lower.includes("eligible")) {
    return "Our courses are designed for students from **Grade 3 to Grade 12** (ages ~8-18). The curriculum adapts to each student's level!";
  }
  if (lower.includes("time") || lower.includes("schedule") || lower.includes("timing")) {
    return "🕑 **Class Schedule:**\n- **Mon–Fri:** Online Theory Classes\n- **Saturday:** 9AM–1PM Practical Session (In-person at our Dehradun center)";
  }
  if (lower.includes("python") || lower.includes("programming")) {
    return "Yes! Python programming is a key part of our curriculum starting from **Week 10** in the Core phase. Students learn variables, loops, functions, lists, and apply Python to control robots and build AI projects!";
  }
  if (lower.includes("robot") || lower.includes("robotics")) {
    return "🤖 Our robotics curriculum covers:\n- Servo & DC motors\n- Line Follower & Obstacle Avoiding robots\n- Bluetooth & Mobile app controlled robots\n- 3D printing & circuit design\n- Drone basics in our Tinkering Lab!";
  }
  return null;
}

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "👋 Hi! I'm NextGenie AI Assistant. Ask me anything about our courses, timings, pricing, or services!" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsTyping(true);

    setTimeout(() => {
      const reply = getQuickReply(userMsg) || "Thanks for your question! For detailed information, please contact us at **+91-9259339454** or visit our center at Sahastradhara Road, Dehradun. You can also scroll through this website for more details! 😊";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl cursor-pointer shadow-lg"
        style={{
          background: "linear-gradient(135deg, hsl(174 100% 50%), hsl(264 100% 59%))",
          border: "2px solid hsl(174 100% 50% / 0.5)",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: isOpen ? "0 0 0px transparent" : "0 0 20px hsl(174 100% 50% / 0.4), 0 0 60px hsl(174 100% 50% / 0.15)" }}
      >
        {isOpen ? "✕" : "🤖"}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] rounded-2xl overflow-hidden flex flex-col"
            style={{
              height: "480px",
              background: "hsl(210 80% 5%)",
              border: "1px solid hsl(174 100% 50% / 0.25)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 30px hsl(174 100% 50% / 0.1)",
            }}
          >
            {/* Header */}
            <div
              className="px-5 py-4 flex items-center gap-3"
              style={{
                background: "linear-gradient(135deg, hsl(207 72% 8%), hsl(210 80% 6%))",
                borderBottom: "1px solid hsl(174 100% 50% / 0.15)",
              }}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg"
                style={{ background: "hsl(174 100% 50% / 0.15)", border: "1px solid hsl(174 100% 50% / 0.3)" }}>
                🤖
              </div>
              <div>
                <div className="text-foreground font-display text-sm font-bold tracking-wide">NextGenie AI</div>
                <div className="text-primary text-xs font-mono">● Online</div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ scrollbarWidth: "thin" }}>
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-2.5 text-[0.85rem] leading-relaxed ${
                      msg.role === "user" ? "text-primary-foreground" : "text-foreground"
                    }`}
                    style={
                      msg.role === "user"
                        ? { background: "linear-gradient(135deg, hsl(174 100% 50%), hsl(174 100% 40%))" }
                        : { background: "hsl(207 72% 10%)", border: "1px solid hsl(174 100% 50% / 0.1)" }
                    }
                  >
                    {msg.content.split("\n").map((line, j) => (
                      <span key={j}>
                        {line.split(/(\*\*[^*]+\*\*)/).map((part, k) =>
                          part.startsWith("**") && part.endsWith("**") ? (
                            <strong key={k} className="text-primary">{part.slice(2, -2)}</strong>
                          ) : (
                            <span key={k}>{part}</span>
                          )
                        )}
                        {j < msg.content.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="rounded-xl px-4 py-2.5 text-sm text-muted-foreground"
                    style={{ background: "hsl(207 72% 10%)", border: "1px solid hsl(174 100% 50% / 0.1)" }}>
                    <span className="animate-pulse">●●●</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 pb-2 flex gap-1.5 flex-wrap">
              {["Courses", "Pricing", "Demo", "Location"].map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); }}
                  className="text-[0.7rem] font-mono px-2.5 py-1 rounded-full cursor-pointer transition-all hover:bg-primary hover:text-primary-foreground"
                  style={{ background: "hsl(174 100% 50% / 0.08)", border: "1px solid hsl(174 100% 50% / 0.2)", color: "hsl(174 100% 50%)" }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-2">
              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2.5 rounded-lg text-foreground text-[0.85rem] outline-none"
                  style={{
                    background: "hsl(207 72% 8%)",
                    border: "1px solid hsl(174 100% 50% / 0.15)",
                  }}
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg font-bold text-primary-foreground text-sm cursor-pointer transition-all hover:opacity-90"
                  style={{ background: "hsl(174 100% 50%)" }}
                >
                  ➤
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
