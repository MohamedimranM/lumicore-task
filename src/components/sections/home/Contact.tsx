"use client";

import { useState } from "react";

// ── Decorative geometric lines (top-right corner) ────────────────
const TopRightDecor = () => (
  <svg
    className="absolute top-0 right-0 pointer-events-none"
    width="220"
    height="200"
    viewBox="0 0 220 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <polygon points="160,10 210,10 210,60 160,10" stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none" />
    <polygon points="140,5 215,5 215,80 140,5"   stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="none" />
    <polygon points="120,0 218,0 218,98 120,0"   stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none" />
    <line x1="155" y1="10" x2="210" y2="65"     stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
    <line x1="138" y1="5"  x2="215" y2="82"     stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
  </svg>
);

// ── Decorative geometric lines (bottom-left corner) ───────────────
const BottomLeftDecor = () => (
  <svg
    className="absolute bottom-0 left-0 pointer-events-none"
    width="220"
    height="200"
    viewBox="0 0 220 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <polygon points="60,190 10,190 10,140 60,190" stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none" />
    <polygon points="80,195 5,195 5,120 80,195"   stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="none" />
    <polygon points="100,200 2,200 2,102 100,200" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none" />
    <line x1="65"  y1="190" x2="10" y2="135"     stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
    <line x1="82"  y1="195" x2="5"  y2="118"     stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
  </svg>
);

export const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background: "#000000",
        minHeight: "518px",
      }}
    >
      {/* ── Decorative corners ── */}
      <TopRightDecor />
      <BottomLeftDecor />

      {/* ── Inner layout ── */}
      <div
        className="relative z-10 mx-auto flex flex-col lg:flex-row items-center lg:items-start"
        style={{
          maxWidth: "1444px",
          paddingTop: "80px",
          paddingBottom: "80px",
          paddingLeft: "clamp(24px, 8vw, 115px)",
          paddingRight: "clamp(24px, 8vw, 115px)",
          gap: "65px",
          minHeight: "518px",
        }}
      >

        {/* ── LEFT: label + heading + description ── */}
        <div
          className="flex flex-col justify-center shrink-0 w-full lg:w-[380px] xl:w-[420px]"
        >
          {/* "Get in touch" badge */}
          <div className="mb-6">
            <span
              className="inline-block px-5 py-2 rounded-full text-white text-sm font-medium"
              style={{ background: "#1BBFC9" }}
            >
              Get in touch
            </span>
          </div>

          {/* Heading */}
          <h2
            className="text-white font-bold mb-4"
            style={{ fontSize: "clamp(22px, 2.4vw, 30px)", lineHeight: "1.25" }}
          >
            Let's discuss your project!
          </h2>

          {/* Description */}
          <p
            className="text-gray-300"
            style={{ fontSize: "15px", lineHeight: "1.75", maxWidth: "380px" }}
          >
            Contact us today and learn more about how our interior fit out &amp; custom
            manufacturing services can bring your ideas to life.
          </p>
        </div>

        {/* ── RIGHT: form ── */}
        <div className="flex-1 w-full">
          <h3
            className="text-white font-bold mb-6"
            style={{ fontSize: "clamp(20px, 2vw, 28px)", lineHeight: "1.2" }}
          >
            We Love to Hear From You
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col" style={{ gap: "14px" }}>

            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "14px" }}>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full rounded-lg bg-white text-gray-800 placeholder-gray-400 outline-none
                           focus:ring-2 focus:ring-[#1BBFC9] transition-all"
                style={{
                  height: "54px",
                  padding: "0 18px",
                  fontSize: "15px",
                  border: "none",
                }}
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full rounded-lg bg-white text-gray-800 placeholder-gray-400 outline-none
                           focus:ring-2 focus:ring-[#1BBFC9] transition-all"
                style={{
                  height: "54px",
                  padding: "0 18px",
                  fontSize: "15px",
                  border: "none",
                }}
              />
            </div>

            {/* Row 2: Phone (full width) */}
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full rounded-lg bg-white text-gray-800 placeholder-gray-400 outline-none
                         focus:ring-2 focus:ring-[#1BBFC9] transition-all"
              style={{
                height: "54px",
                padding: "0 18px",
                fontSize: "15px",
                border: "none",
              }}
            />

            {/* Row 3: Message textarea */}
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Message"
              rows={5}
              className="w-full rounded-lg bg-white text-gray-800 placeholder-gray-400 outline-none
                         focus:ring-2 focus:ring-[#1BBFC9] transition-all resize-none"
              style={{
                padding: "16px 18px",
                fontSize: "15px",
                border: "none",
                height: "130px",
              }}
            />

            {/* Row 4: Submit button */}
            <button
              type="submit"
              className="rounded-lg text-white font-semibold transition-all duration-200
                         hover:brightness-110 active:scale-[0.98]"
              style={{
                background: "#1BBFC9",
                height: "54px",
                fontSize: "16px",
                width: "200px",
              }}
            >
              Submit
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}