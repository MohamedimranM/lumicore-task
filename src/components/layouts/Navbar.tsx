"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

const navItems = ["Our Service", "About Us", "Contact Us"];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Ensure client-side only rendering to prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <header 
      className="fixed top-[30px] left-1/2 z-50 h-[77px] w-[1200px] max-w-[calc(100%-24px)] -translate-x-1/2 rounded-[10px] bg-[#00000069] px-4 backdrop-blur-xs md:px-6"
      suppressHydrationWarning
    >
      <div className="relative h-full w-full">
        <div className="absolute top-1/2 left-0 flex -translate-y-1/2 items-center gap-5">
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="relative z-60 inline-flex h-10 w-10 touch-manipulation items-center justify-center text-white md:hidden"
            suppressHydrationWarning
          >
            {isMounted && isMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <span className="flex flex-col items-center gap-1.5">
                <span className="h-0.5 w-6 bg-white" />
                <span className="h-0.5 w-6 bg-white" />
                <span className="h-0.5 w-6 bg-white" />
              </span>
            )}
          </button>

          <nav className="hidden h-[36px] w-[425px] items-center gap-[38px] text-base leading-none font-medium text-white md:flex">
            {navItems.map((item) => (
              <a key={item} href="#" className="whitespace-nowrap transition-opacity hover:opacity-85">
                {item}
              </a>
            ))}
          </nav>
        </div>

        <a href="#" className="absolute top-1/2 left-1/2 block h-[59px] w-[155px] -translate-x-1/2 -translate-y-1/2">
          <Image
            src="/images/logo/Idealbrand.svg"
            alt="Ideal Factory"
            width={155}
            height={59}
            className="h-[59px] w-[155px]"
            priority
          />
        </a>

        <div className="absolute top-1/2 right-0 hidden -translate-y-1/2 md:block">
          <PrimaryButton text="Start Your Project" iconSrc="/images/icons/Vector.png" />
        </div>

        <div
          id="mobile-nav-menu"
          className={`absolute top-[calc(100%+12px)] left-0 z-55 w-full overflow-hidden rounded-[10px] bg-black transition-all duration-300 md:hidden ${
            isMounted && isMenuOpen ? "max-h-[360px] p-4 opacity-100 pointer-events-auto" : "max-h-0 p-0 opacity-0 pointer-events-none"
          }`}
          suppressHydrationWarning
        >
          <nav className="flex flex-col gap-3">
            {navItems.map((item, index) => (
              <a
                key={item}
                href="#"
                className={`rounded-md px-2 py-2 text-base font-medium text-white transition-all duration-300 ${
                  isMounted && isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="mt-4">
            <PrimaryButton
              text="Start Your Project"
              iconSrc="/images/icons/Vector.png"
              className="w-full justify-center"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
