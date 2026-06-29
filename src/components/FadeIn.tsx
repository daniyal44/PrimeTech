import React from "react";
import { motion } from "framer-motion";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: keyof JSX.IntrinsicElements | React.ComponentType<any>;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = "div",
  className = "",
}) => {
  // Dynamically create the motion component using motion.create
  const MotionComponent = React.useMemo(() => {
    if (typeof motion.create === "function") {
      return motion.create(as as any);
    }
    // Fallback if motion.create is not available (compatibility with older/other versions)
    if (typeof as === "string" && (motion as any)[as]) {
      return (motion as any)[as];
    }
    return (motion as any).div;
  }, [as]);

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};
