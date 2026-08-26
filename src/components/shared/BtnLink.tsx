interface BtnLinkProps {
  href: string;
  text: string;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}

export const BtnLink = ({
  href,
  text,
  className = "",
  variant = "primary",
}: BtnLinkProps) => {
  const baseStyles =
    "px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base outline-none cursor-pointer relative overflow-hidden transition-all duration-300 active:scale-[0.98] inline-flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:via-indigo-500 hover:to-blue-600 text-white shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/35 border border-indigo-400/20",
    secondary:
      "bg-box-bg text-heading-1 border border-box-border hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm",
    outline:
      "border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40",
  };

  return (
    <a
      href={href}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
    >
      <span className="relative z-10">{text}</span>
    </a>
  );
};
