import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "default" | "primary" | "danger" | "ghost";
type Size = "md" | "sm" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  default: "bg-bg-glass border border-border text-text hover:bg-bg-glass-hover hover:border-border-glow",
  primary:
    "bg-gradient-to-br from-neon-purple to-neon-blue text-white border border-transparent shadow-glow-purple hover:brightness-110",
  danger:
    "text-neon-red border border-neon-red/25 hover:bg-neon-red/10 hover:border-neon-red/40 bg-transparent",
  ghost: "bg-transparent border border-transparent hover:bg-white/6",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-5 py-2.5 text-[13px] rounded-xl",
  sm: "px-3 py-1.5 text-xs rounded-lg",
  icon: "w-9 h-9 p-0 rounded-[10px] text-base",
};

export function Button({ variant = "default", size = "md", className = "", children, ...rest }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
