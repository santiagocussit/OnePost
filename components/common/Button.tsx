import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "ghost";
}

export function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "bg-neutral-50 text-neutral-950 hover:bg-neutral-200 disabled:bg-neutral-700 disabled:text-neutral-400"
      : "border border-neutral-700 bg-transparent text-neutral-100 hover:bg-neutral-900 disabled:text-neutral-600";

  return (
    <button
      className={`min-h-10 rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
