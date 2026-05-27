import { useRef, useState, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glowColor?: string;
}

const TiltCard = ({ children, className = "", intensity = 15, glowColor = "174 100% 50%" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    boxShadow: "none",
  });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setStyle({
      transform: `perspective(1000px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) scale3d(1.03, 1.03, 1.03)`,
      boxShadow: `${-x * 20}px ${y * 20}px 40px hsl(${glowColor} / 0.15), 0 0 20px hsl(${glowColor} / 0.1)`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      boxShadow: "none",
    });
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-300 ${className}`}
      style={{ ...style, transformStyle: "preserve-3d" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
};

export default TiltCard;
