"use client";

// SVG Icons
const UploadFloorIcon = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="3"
      y="3"
      width="12"
      height="12"
      rx="1.5"
      stroke="white"
      strokeWidth="1.8"
    />
    <rect
      x="21"
      y="3"
      width="12"
      height="12"
      rx="1.5"
      stroke="white"
      strokeWidth="1.8"
    />
    <rect
      x="3"
      y="21"
      width="12"
      height="12"
      rx="1.5"
      stroke="white"
      strokeWidth="1.8"
    />
    <rect
      x="21"
      y="21"
      width="12"
      height="12"
      rx="1.5"
      stroke="white"
      strokeWidth="1.8"
    />
  </svg>
);

const Design3DIcon = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 10l12-6 12 6v16l-12 6L6 26V10z"
      stroke="white"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M18 4v28" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M6 10l12 6 12-6"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const LiveEditIcon = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="3"
      y="6"
      width="26"
      height="20"
      rx="2"
      stroke="white"
      strokeWidth="1.8"
    />
    <path
      d="M10 30h12M16 26v4"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M28 2l6 6-10 10-7 1 1-7 10-10z"
      stroke="white"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

const CheckIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="10" cy="10" r="10" fill="#1BBFC9" />
    <path
      d="M6 10.5l2.5 2.5 5.5-6"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowCircleIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="14" cy="14" r="13" stroke="white" strokeWidth="1.5" />
    <path
      d="M11 14h8M16 11l3 3-3 3"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const steps = [
  { icon: <UploadFloorIcon />, label: "Upload Floor\nPlan" },
  { icon: <Design3DIcon />, label: "Get 3D Design" },
  { icon: <LiveEditIcon />, label: "Live Design Edit" },
];

export const VillaInteriorBanner = () => {
 return (
  <div className="w-full px-4 py-8 lg:py-12">
    <div className="relative w-full max-w-[1203px] mx-auto overflow-hidden rounded-[24px] lg:rounded-[40px]">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/gallery/designbg.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 px-6 py-10 md:px-10 lg:px-[60px] lg:py-[50px]">
        {/* Left Side */}
        <div className="w-full lg:max-w-[420px] flex flex-col gap-5">
          <div>
            <h2 className="text-white font-bold text-[28px] md:text-[34px] leading-tight">
              Design Your Villa Interiors
            </h2>

            <h2 className="text-[#1BBFC9] font-bold text-[28px] md:text-[34px] leading-tight">
              Before Spending a Dirham
            </h2>
          </div>

          <p className="text-gray-300 font-medium text-sm md:text-base leading-relaxed">
            Upload your villa floor plan and collaborate live with our
            designers to create a full 3D interior concept within an hour.
          </p>

          {/* Benefits */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-8">
              <div className="flex items-center gap-2">
                <img
                  src="/images/icons/righttick.png"
                  alt="No guessing"
                  className="w-5 h-5"
                />
                <span className="text-white text-sm">
                  No guessing
                </span>
              </div>

              <div className="flex items-center gap-2">
                <img
                  src="/images/icons/righttick.png"
                  alt="No Expensive Redesigns"
                  className="w-5 h-5"
                />
                <span className="text-white text-sm">
                  No Expensive Redesigns
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <img
                src="/images/icons/righttick.png"
                alt="No Delays"
                className="w-5 h-5"
              />
              <span className="text-white text-sm">
                No Delays
              </span>
            </div>
          </div>

          {/* CTA */}
          <button
            className="
              w-full
              sm:w-fit
              flex
              items-center
              justify-center
              gap-3
              px-5
              py-3
              rounded-[10px]
              bg-[#57B7C0]
              border
              border-[#1BBFC9]
              text-white
              font-semibold
              text-sm
              md:text-base
              transition-all
              duration-200
              hover:brightness-110
              active:scale-95
            "
          >
            Start Your 3D Interior Design
            <ArrowCircleIcon />
          </button>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="
                  w-full
                  sm:max-w-[170px]
                  mx-auto
                  min-h-[220px]
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-5
                  p-6
                  rounded-[20px]
                  border
                  border-[#1BBFC9]
                  bg-white/10
                  backdrop-blur-md
                "
              >
                <div
                  className="
                    w-[64px]
                    h-[64px]
                    md:w-[76px]
                    md:h-[76px]
                    rounded-full
                    bg-[#1BBFC9]
                    flex
                    items-center
                    justify-center
                  "
                >
                  {step.icon}
                </div>

                <span
                  className="
                    text-white
                    text-center
                    font-medium
                    text-sm
                    md:text-[15px]
                    leading-relaxed
                    whitespace-pre-line
                  "
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);
};
