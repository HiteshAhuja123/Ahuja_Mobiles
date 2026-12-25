import { cn } from "@/lib/utils";

/** Heavy geometric typographic wordmark. Works on light & dark via `tone`. */
export function Wordmark({
  tone = "dark",
  size = "md",
  className,
}: {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const s = { sm: "text-[1.35rem]", md: "text-[1.75rem]", lg: "text-5xl" }[size];
  return (
    <span
      aria-label="AHUJA Mobiles"
      className={cn("inline-flex flex-col leading-none", tone === "dark" ? "text-slate" : "text-ivory", className)}
    >
      <span className={cn("font-display font-extrabold tracking-[-0.06em]", s)} style={{ fontWeight: 800 }}>
        AHUJA
      </span>
      <span
        className={cn(
          "mt-[0.3em] text-[0.56rem] font-bold uppercase tracking-[0.62em] pl-[0.1em]",
          tone === "dark" ? "text-bronze-deep" : "text-bronze",
        )}
      >
        Mobiles
      </span>
    </span>
  );
}
