type ZoomTextOverlayProps = {
  progress: number;
  scale: number;
};

export const ZoomTextOverlay = ({ progress, scale }: ZoomTextOverlayProps) => {
  // Keep this hidden longer so reverse scroll shows villa+content before zoom text returns.
  const textOpacity = 1 - Math.min(1, Math.max(0, (progress - 0.46) / 0.12));

  return (
    <div
      className="absolute inset-0 z-10 flex items-center justify-center"
      style={{ opacity: textOpacity, transition: "opacity 0.35s ease" }}
    >
      <p
        className="w-full text-center [font-family:var(--font-lexend)] text-[52px] leading-[120%] font-normal tracking-normal sm:text-[88px] xl:text-[150px]"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          WebkitTextStroke: "2px #FFFFFF",
          color: "transparent",
          backgroundImage: progress > 0 ? "url('/images/home/villa.jpg')" : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        Our <br /> Interior <br /> Solutions
      </p>
    </div>
  );
};
