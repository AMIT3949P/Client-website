const Particles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${6 + Math.random() * 6}s`,
    size: `${2 + Math.random() * 3}px`,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-primary"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 6px hsl(174 100% 50%)",
            animation: `particleFloat ${p.duration} linear ${p.delay} infinite`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
