import Image from "next/image";

type PrimaryButtonProps = {
  text: string;
  iconSrc: string;
  onClick?: () => void;
  className?: string;
};

export const PrimaryButton = ({ text, iconSrc, onClick, className = "" }: PrimaryButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-13 w-53 items-center justify-center gap-2.5 rounded-[10px] bg-[#57B7C0] px-5 py-3 text-base leading-none font-medium text-white transition-opacity hover:opacity-90 ${className}`}
    >
      <Image src={iconSrc} alt="Button icon" width={22} height={22} />
      <span className="whitespace-nowrap">{text}</span>
    </button>
  );
};
