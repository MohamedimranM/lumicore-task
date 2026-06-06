"use client";

import { useState } from "react";

const QuoteIcon = () => (
  <svg width="48" height="40" viewBox="0 0 48 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M0 40V24.8C0 20.267 1.067 16.267 3.2 12.8C5.333 9.333 8.533 6.4 12.8 4L16 8C13.333 9.867 11.333 12 10 14.4C8.667 16.8 8 19.467 8 22.4H16V40H0ZM26 40V24.8C26 20.267 27.067 16.267 29.2 12.8C31.333 9.333 34.533 6.4 38.8 4L42 8C39.333 9.867 37.333 12 36 14.4C34.667 16.8 34 19.467 34 22.4H42V40H26Z"
      fill="#1BBFC9"
    />
  </svg>
);

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 5L7 10L12 15" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 5L13 10L8 15" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const testimonials = [
  {
    id: 1,
    text: "Working with Ideal Factory was the best decision for our villa. Every kitchen, closet and door felt like part of one coordinated whole.",
    name: "Sarah Johnson",
    role: "Customer",
    avatar: "/images/avatar-sarah.jpg",
  },
  {
    id: 2,
    text: "Working with Ideal Factory was the best decision for our villa. Every kitchen, closet and door felt like part of one coordinated whole.",
    name: "Alex Roke",
    role: "Customer",
    avatar: "/images/avatar-alex.jpg",
  },
  {
    id: 3,
    text: "Lorem ipsum dolor sit amet consectetura dipiscin g ipsum rephen elit libero facilisis etiam ridiculus Lorem ipsum dolor sit amet consectetura dipiscin g ipsum rephen elit libero facilisis etiam ridiculus",
    name: "Maria Lopez",
    role: "Customer",
    avatar: "/images/avatar-maria.jpg",
  },
  {
    id: 4,
    text: "Lorem ipsum dolor sit amet consectetura dipiscin g ipsum rephen elit libero facilisis etiam ridiculus Lorem ipsum dolor sit amet consectetura dipiscin g ipsum rephen elit libero facilisis etiam ridiculus",
    name: "James Carter",
    role: "Customer",
    avatar: "/images/avatar-james.jpg",
  },
] as const;

interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  avatar: string;
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div
      className="flex flex-col justify-between rounded-2xl p-7 sm:p-8 h-full"
      style={{
        background: "#2D2829",
        border: "1px solid rgba(255,255,255,0.06)",
        minHeight: "340px",
      }}
    >
      {/* Quote icon */}
      <div className="mb-5">
        <QuoteIcon />
      </div>

      {/* Review text */}
      <p className="text-gray-400 text-sm sm:text-[15px] leading-relaxed flex-1 mb-7">
        {item.text}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-auto">
        {/* Avatar */}
        <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-gray-600">
          {/* <img
            src={item.avatar}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentNode.style.background =
                "linear-gradient(135deg,#1BBFC9,#0a7a82)";
            }} */}
          {/* /> */}
        </div>
        {/* Name + role */}
        <div>
          <p className="font-semibold text-sm sm:text-base" style={{ color: "#1BBFC9" }}>
            {item.name}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export const TestimonialsSection = () => {
  const [startIndex, setStartIndex] = useState(0);
  const visible = 2; // show 2 cards at a time on desktop

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      Math.min(prev + 1, testimonials.length - visible)
    );
  };

  const visibleCards = testimonials.slice(startIndex, startIndex + visible);
  const canPrev = startIndex > 0;
  const canNext = startIndex + visible < testimonials.length;

  return (
    <section
      className="w-full"
      style={{
        background: "#231F20",
        paddingTop: "50px",
        paddingBottom: "50px",
        paddingLeft: "clamp(24px, 7.6vw, 110px)",
        paddingRight: "clamp(24px, 7.6vw, 110px)",
      }}
    >
      <div className="max-w-[1220px] mx-auto flex flex-col lg:flex-row gap-[10px] items-start">

        {/* ── LEFT: Label + Heading + Nav ── */}
        <div
          className="flex flex-col justify-between shrink-0 w-full lg:w-[300px] xl:w-[340px]"
          style={{ minHeight: "340px" }}
        >
          <div className="flex flex-col gap-4">
            {/* Label */}
            <p className="font-semibold text-base tracking-wide" style={{ color: "#1BBFC9" }}>
              Testimonials
            </p>

            {/* Heading */}
            <h2 className="text-white font-bold text-2xl sm:text-3xl xl:text-[34px] leading-snug">
              What They're Talking About
              <br />
              Company ?
            </h2>
          </div>

          {/* Nav arrows */}
          <div className="flex items-center gap-3 mt-8 lg:mt-0">
            <button
              onClick={handlePrev}
              disabled={!canPrev}
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200
                         hover:bg-white/10 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ borderColor: "rgba(255,255,255,0.35)" }}
              aria-label="Previous"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={handleNext}
              disabled={!canNext}
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200
                         hover:bg-white/10 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ borderColor: "rgba(255,255,255,0.35)" }}
              aria-label="Next"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* ── RIGHT: Testimonial cards ── */}

        {/* Desktop: show 2 side-by-side with slide */}
        <div className="hidden lg:grid flex-1 grid-cols-2 gap-[10px]">
          {visibleCards.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        {/* Mobile / Tablet: show 1 at a time */}
        <div className="flex lg:hidden w-full flex-col gap-4">
          <TestimonialCard item={testimonials[startIndex]} />
          <div className="flex justify-center gap-2 mt-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setStartIndex(i)}
                className="w-2 h-2 rounded-full transition-all duration-200"
                style={{
                  background: i === startIndex ? "#1BBFC9" : "rgba(255,255,255,0.25)",
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}