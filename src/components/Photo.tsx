import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Renders the owner's real photograph if the file exists in /public/images,
 * otherwise a clearly-labelled TEMPORARY placeholder. Never fakes a photo.
 */
export function Photo({
  file,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  position = "center",
}: {
  file: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", "images", file));
  return (
    <div className={cn("relative overflow-hidden bg-mist", className)}>
      {exists ? (
        <Image
          src={`/images/${file}`}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      ) : (
        <div
          role="img"
          aria-label={`Placeholder: ${alt}`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center"
          style={{
            background:
              "repeating-linear-gradient(135deg, var(--mist) 0 14px, #e1e6ea 14px 15px)",
          }}
        >
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-bronze-deep">
            Photo pending
          </span>
          <span className="max-w-[16rem] text-xs font-medium text-muted">{alt}</span>
          <code className="rounded bg-white/70 px-2 py-0.5 text-[0.62rem] text-slate">
            public/images/{file}
          </code>
        </div>
      )}
    </div>
  );
}
