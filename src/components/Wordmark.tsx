import { cn } from "@/lib/utils";

/**
 * AHUJA logotype — drawn to match the squared, ultra-heavy lettering on the
 * original shop card (same family as the favicon A). Pure SVG: no font needed.
 */
export function AhujaLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-1.5 -1.5 285 47"
      role="img"
      aria-label="AHUJA"
      className={cn("block w-auto fill-current stroke-current", className)}
      strokeWidth="3"
      strokeLinejoin="round"
    >
      {/* A */}
      <path fillRule="evenodd" d="M0 44V7q0-7 7-7h36q7 0 7 7v37H36V33H14v11ZM14 11v12h22V11Z" />
      {/* H */}
      <path transform="translate(58 0)" d="M0 0H14V16H36V0H50V44H36V28H14V44H0Z" />
      {/* U */}
      <path transform="translate(116 0)" d="M0 0H14V30H36V0H50V37q0 7-7 7H7q-7 0-7-7Z" />
      {/* J */}
      <path transform="translate(174 0)" d="M36 0H50V37q0 7-7 7H7q-7 0-7-7V24H14V30H36Z" />
      {/* A */}
      <path transform="translate(232 0)" fillRule="evenodd" d="M0 44V7q0-7 7-7h36q7 0 7 7v37H36V33H14v11ZM14 11v12h22V11Z" />
    </svg>
  );
}

/** Logotype + descriptor. Works on light & dark via `tone`. */
export function Wordmark({
  tone = "dark",
  size = "md",
  className,
}: {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const h = { sm: "h-[1.35rem]", md: "h-7", lg: "h-10" }[size];
  return (
    <span
      className={cn("inline-flex flex-col leading-none", tone === "dark" ? "text-slate" : "text-ivory", className)}
    >
      <AhujaLogo className={h} />
      <span
        aria-hidden
        className={cn(
          "mt-[0.5em] text-[0.62rem] font-bold uppercase tracking-[0.66em]",
          tone === "dark" ? "text-bronze-deep" : "text-bronze",
        )}
      >
        Mobiles
      </span>
    </span>
  );
}
