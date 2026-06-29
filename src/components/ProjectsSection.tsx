import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./FadeIn";
import { LiveProjectButton } from "./LiveProjectButton";

interface Project {
  id: string;
  name: string;
  category: string;
  images: string[];
}

const PROJECTS: Project[] = [
  {
    id: "01",
    name: "Nextlevel Studio",
    category: "Client",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    ],
  },
  {
    id: "02",
    name: "Aura Brand Identity",
    category: "Personal",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    ],
  },
  {
    id: "03",
    name: "Solaris Digital",
    category: "Client",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-24 pb-32 px-5 sm:px-8 md:px-10 z-10 relative"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none mb-16 sm:mb-20 md:mb-28 select-none">
            Project
          </h2>
        </FadeIn>

        <div className="w-full flex flex-col gap-16 md:gap-24">
          {PROJECTS.map((project, index) => (
            <ProjectCardContainer
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectCardContainerProps {
  project: Project;
  index: number;
  totalCards: number;
}

const ProjectCardContainer: React.FC<ProjectCardContainerProps> = ({
  project,
  index,
  totalCards,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stickyOffset, setStickyOffset] = useState("6rem");

  // Track scroll progress of this container to animate scale of sticky card
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    const updateOffset = () => {
      // 6rem = top-24 (96px), 8rem = top-32 (128px)
      if (window.innerWidth >= 768) {
        setStickyOffset("8rem");
      } else {
        setStickyOffset("6rem");
      }
    };
    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, []);

  // Scale down from 1 to targetScale as we scroll past
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[80vh] sm:h-[85vh] flex flex-col"
    >
      <motion.div
        style={{
          top: `calc(${stickyOffset} + ${index * 28}px)`,
          scale,
        }}
        className="sticky w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-2xl"
      >
        {/* Top Row */}
        <div className="flex justify-between items-center w-full border-b border-[#D7E2EA]/20 pb-4 md:pb-6">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            {/* Number */}
            <span className="font-black text-[clamp(2rem,6vw,90px)] leading-none text-[#D7E2EA] select-none">
              {project.id}
            </span>
            {/* Category & Name */}
            <div className="flex flex-col">
              <span className="text-[#D7E2EA] opacity-60 uppercase text-xs sm:text-sm tracking-widest font-light select-none">
                {project.category}
              </span>
              <h3 className="text-[#D7E2EA] font-medium uppercase text-sm sm:text-base md:text-xl lg:text-2xl tracking-wider leading-tight mt-0.5">
                {project.name}
              </h3>
            </div>
          </div>
          {/* Live Project Button */}
          <LiveProjectButton />
        </div>

        {/* Bottom Row - Two Column Image Grid */}
        <div className="flex flex-row gap-3 sm:gap-4 md:gap-6 mt-4 md:mt-6 flex-1 items-stretch overflow-hidden">
          {/* Left Column (40% width) */}
          <div className="w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-6 justify-between">
            <img
              src={project.images[0]}
              alt={`${project.name} thumbnail 1`}
              className="w-full rounded-[24px] sm:rounded-[36px] md:rounded-[48px] lg:rounded-[60px] object-cover h-[clamp(110px,14vw,230px)] select-none pointer-events-none"
              loading="lazy"
            />
            <img
              src={project.images[1]}
              alt={`${project.name} thumbnail 2`}
              className="w-full rounded-[24px] sm:rounded-[36px] md:rounded-[48px] lg:rounded-[60px] object-cover h-[clamp(140px,18vw,340px)] flex-1 select-none pointer-events-none"
              loading="lazy"
            />
          </div>

          {/* Right Column (60% width) */}
          <div className="w-[60%] flex overflow-hidden">
            <img
              src={project.images[2]}
              alt={`${project.name} large showcase`}
              className="w-full h-full rounded-[24px] sm:rounded-[36px] md:rounded-[48px] lg:rounded-[60px] object-cover select-none pointer-events-none"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
