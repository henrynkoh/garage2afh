"use client";

type CTAButtonProps = {
  onClick: () => void;
  label?: string;
  className?: string;
};

export function CTAButton({
  onClick,
  label = "Download Your Free Copy Now",
  className = "",
}: CTAButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`mx-auto my-8 block w-full max-w-2xl cursor-pointer rounded-none border-none bg-brand-yellow px-6 py-5 text-center text-xl font-bold tracking-tight text-black shadow-sm transition hover:bg-brand-yellow-dark hover:shadow-md sm:text-2xl ${className}`}
    >
      {label}
    </button>
  );
}
