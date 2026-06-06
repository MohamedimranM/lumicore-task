import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import galleryData from "@/data/gallery.json";
// import { NewSection } from "./NewSection";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

type VillaRevealOverlayProps = {
  visible: boolean;
  progress: number;
  headingRevealProgress: number;
  cardsRevealProgress: number;
};

type SolutionCard = {
  image: string;
  subimage: string;
  title: string;
  description: string;
};

export const VillaRevealOverlay = ({
  visible,
  progress,
  headingRevealProgress,
  cardsRevealProgress,
}: VillaRevealOverlayProps) => {
  const cards = galleryData as SolutionCard[];
  const headingReveal = headingRevealProgress;
  const cardsReveal = cardsRevealProgress;
  const canScrollCards = visible && progress >= 0.99;
  const overlayRef = useRef<HTMLDivElement>(null);

  // Reset scroll position when progress drops or when entering villa phase
  useEffect(() => {
    if (overlayRef.current && progress < 0.95) {
      overlayRef.current.scrollTop = 0;
    }
  }, [progress]);

  return (
    <>
    
    <div
      ref={overlayRef}
      className="absolute inset-0 z-20 overscroll-contain px-4 py-12 sm:px-6 sm:py-14"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.35s ease",
        overflowY: canScrollCards ? "auto" : "hidden",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1128px] flex-col items-center text-center">
        <motion.div
          aria-label="Volume logo"
          role="img"
          className="h-[50px] w-[50px] sm:h-[65px] sm:w-[65px] xl:h-[85px] xl:w-[100px]"
          animate={{
            opacity: headingReveal,
            y: (1 - headingReveal) * 24,
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{
            backgroundColor: "#57B7C0",
            WebkitMaskImage: "url('/images/logo/volume.png')",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
            WebkitMaskPosition: "center",
            maskImage: "url('/images/logo/volume.png')",
            maskRepeat: "no-repeat",
            maskSize: "contain",
            maskPosition: "center",
          }}
        />

        <motion.h3
          className="mt-6 w-full [font-family:var(--font-lexend)] text-4xl leading-[120%] font-bold text-white xl:text-[48px]"
          animate={{
            opacity: headingReveal,
            y: (1 - headingReveal) * 18,
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          Our Solutions
        </motion.h3>

        <motion.p
          className="mt-3 w-full [font-family:var(--font-lexend)] text-xl leading-[130%] font-semibold text-white sm:text-2xl xl:text-[32px]"
          animate={{
            opacity: headingReveal,
            y: (1 - headingReveal) * 14,
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          We provide all types of integrated
          <br />
          <span className="text-[#57B7C0]">KITCHEN, CLOSET, DOOR Services</span>
        </motion.p>

        <motion.div
          className="mt-8 grid w-full grid-cols-1 gap-5 lg:grid-cols-2"
          animate={{
            opacity: cardsReveal,
            y: (1 - cardsReveal) * 28,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              className="rounded-[10px] bg-black/35 backdrop-blur-[2px] overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{
                opacity: cardsReveal,
                y: (1 - cardsReveal) * (18 + index * 3),
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="relative h-[180px] w-full overflow-hidden rounded-t-[10px] sm:h-[210px] xl:h-[240px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 564px"
                  className="object-cover object-center"
                />
                {/* Grid Icon Overlay - Top Left */}
                <div
                  className="absolute flex items-center justify-center"
                  style={{
                    top: "5px",
                    left: "11px",
                    width: "56px",
                    height: "56px",
                    padding: "5px 11px",
                    opacity: 1,
                  }}
                >
                  <Image
                    src={card.subimage}
                    alt={`${card.title} grid icon`}
                    width={35}
                    height={35}
                    className="h-11 w-17"
                  />
                </div>
              </div>

              <div className="mt-0 flex items-center gap-3 px-3 pt-3">
                <h4 className="[font-family:var(--font-lexend)] text-[24px] leading-[120%] font-bold text-white">
                  {card.title}
                </h4>
              </div>

              <div className="mt-2 flex items-end justify-between gap-2 px-3 pb-3">
                <p className="text-left [font-family:var(--font-lexend)] text-[16px] leading-[145%] font-medium text-white/90">
                  {card.description}
                </p>
                {/* Arrow Icon Right */}
                <Image
                  src="/images/icons/arrow.png"
                  alt="Arrow right"
                  width={20}
                  height={20}
                  className="flex-shrink-0"
                />
              </div>
            </motion.article>
          ))}
        </motion.div>
        <div className="mt-10">
          
        <PrimaryButton text="Explore our project" iconSrc="/images/icons/Vector.png" />
        </div>
      </div>
          <div className="mt-20">

        {/* <NewSection/> */}
          </div>
    </div>
    </>
  );
};
