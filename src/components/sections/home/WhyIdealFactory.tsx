"use client";

const CheckIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0 mt-0.5"
  >
    <circle cx="11" cy="11" r="11" fill="rgba(255,255,255,0.15)" />
    <circle cx="11" cy="11" r="10" stroke="white" strokeWidth="1.2" />
    <path
      d="M6.5 11.5l3 3 6-7"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 3.5C3 3.5 4 2 5.5 2C7 2 8 4 8.5 5C9 6 8 7 8 7C8 7 8.5 8.5 10 10C11.5 11.5 13 12 13 12C13 12 14 11 15 11.5C16 12 18 13 18 14.5C18 16 16.5 17 16.5 17C15.5 18 13 18 10 15C7 12 2 8.5 3 3.5Z"
      stroke="white"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M13 3C13 3 17 3 17 7"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M13 6C13 6 14 6 14 7"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const reasons = [
  "One factory for kitchens, wardrobes, doors, and premium window systems.",
  "Fast 3D design before production",
  "Precision manufacturing with European machinery",
  "Solutions designed for UAE villas",
];

export const WhyIdealFactory = () => {
  return (
    <section className="w-full bg-[#fff] py-10 px-4 sm:px-8 lg:px-16 flex items-center justify-center">
      {/* ── Card ── */}
      <div
        className="relative w-full max-w-[1196px] rounded-[10px] overflow-hidden flex flex-col lg:flex-row items-center"
        style={{
          minHeight: "490px",
          background: "linear-gradient(135deg, #000000 0%, #1a6e74 60%, #57B7C0 100%)",
        }}
      >
        {/* ── LEFT: 3D Kitchen Illustration ── */}
        <div
          className="relative flex items-end justify-center lg:justify-start shrink-0
                     w-full lg:w-[50%] xl:w-[48%]
                     h-[280px] sm:h-[340px] lg:h-full
                     px-0 lg:pl-0"
        >
          {/* Replace src with your actual 3D kitchen image */}
          <img
            src="/images/gallery/kitchesetup.png"
            alt="3D Kitchen Illustration"
            className="w-full h-full object-contain object-bottom lg:object-left-bottom"
            style={{ maxHeight: "490px" }}
          />
        </div>

        {/* ── RIGHT: Text content ── */}
        <div
          className="flex flex-col justify-center w-full lg:w-[52%] xl:w-[52%]
                     px-6 sm:px-10 lg:pr-14 lg:pl-0 xl:pr-20
                     pb-10 lg:pb-0 pt-0 lg:pt-0"
          style={{ gap: "25px" }}
        >
          {/* Heading */}
          <h2 className="text-white font-bold text-3xl sm:text-4xl xl:text-[44px] leading-tight">
            Why Villa Owners Choose{" "}
            <br className="hidden sm:block" />
            Ideal Factory
          </h2>

          {/* Checklist */}
          <ul className="flex flex-col gap-4">
            {reasons.map((reason, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-white/90 text-sm sm:text-base leading-snug">
                  {reason}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div>
            <button
              className="flex items-center gap-3 px-7 py-4 rounded-xl text-[#57B7C0] font-semibold text-sm sm:text-base
                         border border-white/40 bg-white backdrop-blur-sm
                         transition-all duration-200 hover:bg-white/20 active:scale-95"
            >
              <PhoneIcon />
              Start Your Free 3D Design
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}