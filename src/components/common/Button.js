"use client";

export default function Button({
  type = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const variants = {
    primary:
      "bg-[#1F6FE5] hover:bg-[#1A5FCB] text-white border border-transparent",
    secondary:
      "bg-white hover:bg-[#F5F8FD] text-[#081C44] border border-[#E6ECF5]",
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
        variants[variant] || variants.primary
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
