import Image from 'next/image'

export const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-black h-screen lg:h-[877px]">
      <Image
        src="/images/home/hero.png"
        alt="Hero"
        width={1440}
        height={877}
        priority
        className="h-full w-full object-cover"
        style={{ width: '100%', height: 'auto' }}
      />

      <div className="absolute top-1/2 left-1/2 z-10 flex w-full max-w-[calc(100%-24px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-5.25 px-3 sm:max-w-158 sm:px-0 xl:top-62 xl:left-35.75 xl:w-auto xl:max-w-none xl:translate-x-0 xl:translate-y-0">
        <div className="h-auto w-full rounded-[10px] bg-black/25 px-5 py-6 sm:px-7.5 sm:py-7.5 xl:h-105.75 xl:w-158">
        <p className="[font-family:var(--font-lexend)] text-[30px] leading-[120%] font-bold tracking-normal align-middle text-white sm:text-[38px] xl:text-[48px]">
          Design & Delivery of
          <br />
          Your Villa Interiors
        </p>
        <p className="mt-2 [font-family:var(--font-lexend)] text-[30px] leading-[120%] font-bold tracking-normal align-middle text-[#57B7C0] sm:mt-3 sm:text-[38px] xl:text-[48px]">
          Made simple
        </p>
        <p className="mt-3 [font-family:var(--font-inter)] h-auto w-full text-[15px] leading-[150%] font-medium tracking-normal text-white sm:text-[18px] xl:h-13.5 xl:w-144.5">
          Kitchens, closets, doors, and premium uPVC windows designed, manufactured, and installed by one trusted Emirati factory.
        </p>
        <button
          type="button"
          className="mt-5 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-white px-4 [font-family:var(--font-inter)] text-center text-[16px] leading-6 font-bold tracking-normal align-middle text-[#231F20] sm:w-fit sm:px-6 sm:text-[18px]"
        >
          <span>Get Your FREE 3D Design Now</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        
      </div>
      </div>
    
    </section>
  )
}
