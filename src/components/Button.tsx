import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "light" | "bronze";
};

const styles = {
  primary: "bg-slate text-ivory hover:bg-ink",
  secondary: "border border-slate/25 text-slate hover:border-slate hover:bg-slate hover:text-ivory",
  light: "bg-ivory text-slate hover:bg-white",
  bronze: "bg-bronze text-ink hover:bg-[#c29d74]",
};

export function Button({ variant = "primary", className, ...p }: Props) {
  return (
    <a
      {...p}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-bold tracking-tight transition-all duration-300 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
        styles[variant],
        className,
      )}
    />
  );
}
