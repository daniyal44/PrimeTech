import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "" }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Track the scroll progress of the paragraph element
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  // Convert text into an array of characters
  const characters = Array.from(text);
  const totalChars = characters.length;

  return (
    <p ref={containerRef} className={className}>
      {characters.map((char, index) => {
        // Define the progress range for this specific character
        const start = index / totalChars;
        const end = (index + 1) / totalChars;

        return (
          <Character
            key={index}
            char={char}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};

interface CharacterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Character: React.FC<CharacterProps> = ({ char, progress, range }) => {
  // Map the scroll progress to an opacity value from 0.2 to 1
  const opacity = useTransform(progress, range, [0.2, 1]);

  if (char === " ") {
    return <span> </span>;
  }

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder to reserve exact space in the flow */}
      <span className="opacity-0 select-none">{char}</span>
      {/* Absolutely positioned animated character */}
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
};
