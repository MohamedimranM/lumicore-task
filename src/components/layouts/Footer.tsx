"use client";

// ── Icons ─────────────────────────────────────────────────────────

const GlobeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-0.5">
    <circle cx="10" cy="10" r="8.5" stroke="#1BBFC9" strokeWidth="1.5" />
    <ellipse cx="10" cy="10" rx="3.5" ry="8.5" stroke="#1BBFC9" strokeWidth="1.5" />
    <line x1="1.5" y1="7" x2="18.5" y2="7" stroke="#1BBFC9" strokeWidth="1.5" />
    <line x1="1.5" y1="13" x2="18.5" y2="13" stroke="#1BBFC9" strokeWidth="1.5" />
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-0.5">
    <rect x="1.5" y="4" width="17" height="12" rx="2" stroke="#1BBFC9" strokeWidth="1.5" />
    <path d="M1.5 7l7.5 5.5a2 2 0 0 0 2 0L18.5 7" stroke="#1BBFC9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-1">
    <path d="M3 4.5C3 4.5 4 3 5.5 3C7 3 8 5 8.5 6C9 7 8 8 8 8C8 8 8.5 9.5 10 11C11.5 12.5 13 13 13 13C13 13 14 12 15 12.5C16 13 18 14 18 15.5C18 17 16.5 18 16.5 18C15.5 19 13 19 10 16C7 13 2 9.5 3 4.5Z" stroke="#1BBFC9" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

// ── Logo ──────────────────────────────────────────────────────────
const Logo = () => (
  <div className="flex items-center gap-3">
    {/* Bar icon */}
    <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0"  y="8"  width="8" height="32" rx="2" fill="white" />
      <rect x="12" y="0"  width="8" height="40" rx="2" fill="white" />
      <rect x="24" y="8"  width="8" height="32" rx="2" fill="white" />
    </svg>
    {/* Text */}
    <div className="flex flex-col leading-tight">
      <span className="text-white font-bold text-2xl">Ideal</span>
      <span className="text-white font-bold text-2xl">Factory</span>
    </div>
  </div>
);

// ── Data ──────────────────────────────────────────────────────────
const quickLinks = ["About Us", "Our Team", "Testimonials", "Projects"];
const exploreLinks = ["Walk in Closet", "Wardrobe Closet", "U-Shape Kitchen", "Pantry Kitchen", "Doors"];

const contactItems = [
  { icon: <GlobeIcon />, lines: ["www.idealhome.ae"] },
  { icon: <MailIcon />,  lines: ["info@idealhome.com"] },
  { icon: <PhoneIcon />, lines: ["+971-000-00-000", "971 (0)50 312 2300"] },
];

// ── Footer ────────────────────────────────────────────────────────
export const Footer = () => {
  return (
    <footer
      className="relative w-full overflow-hidden"
      style={{
        // Replace with your bg image:
        backgroundImage: "url('/images/home/footer.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#1a1f24",
        minHeight: "449px",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* ── Main content ── */}
      <div
        className="relative z-10 mx-auto flex flex-col"
        style={{
          maxWidth: "1440px",
          paddingLeft:  "clamp(20px, 5.56vw, 80px)",
          paddingRight: "clamp(20px, 5.56vw, 80px)",
          paddingTop:   "70px",
          paddingBottom:"0",
        }}
      >
        {/* ── Top row: 4 columns ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "10px", paddingBottom: "48px" }}
        >

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-5 lg:pr-6">
            <Logo />
            <p className="text-gray-300 text-sm leading-relaxed" style={{ maxWidth: "300px" }}>
              Our kitchens may not be able to whisk you away to sun kissed foreign shores, but our collection boasts all the quality craftsmanship and style..
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div className="flex flex-col gap-4 lg:pl-8">
            <h4 className="font-semibold text-base" style={{ color: "#1BBFC9" }}>
              Quick Links
            </h4>
            <ul className="flex flex-col gap-[14px]">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-200 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Explore */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-base" style={{ color: "#1BBFC9" }}>
              Explore
            </h4>
            <ul className="flex flex-col gap-[14px]">
              {exploreLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-200 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-base" style={{ color: "#1BBFC9" }}>
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              {contactItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  {item.icon}
                  <div className="flex flex-col gap-0.5">
                    {item.lines.map((line, j) => (
                      <span key={j} className="text-gray-200 text-sm leading-snug">
                        {line}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ── Divider ── */}
        <div
          className="w-full"
          style={{ height: "1px", background: "rgba(255,255,255,0.18)" }}
        />

        {/* ── Bottom bar ── */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6"
        >
          <p className="text-gray-300 text-sm">
            Copyright ©2025 lumicore all rights reserved
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-gray-300 text-sm hover:text-white transition-colors duration-200">
              Terms &amp; Condition
            </a>
            <a href="#" className="text-gray-300 text-sm hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}