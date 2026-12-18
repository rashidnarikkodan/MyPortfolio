import type { PortraitSources } from "@/lib/utils/portrait";

interface IdentityPortraitProps {
  portrait: PortraitSources | null;
  name: string;
}

export function IdentityPortrait({ portrait, name }: IdentityPortraitProps) {
  if (!portrait) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full overflow-hidden select-none"
    >
      <picture className="block h-full w-full">
        {portrait.avifSrc ? (
          <source srcSet={portrait.avifSrc} type="image/avif" />
        ) : null}
        {portrait.webpSrc ? (
          <source srcSet={portrait.webpSrc} type="image/webp" />
        ) : null}
        <img
          src={portrait.src}
          alt={name}
          width={portrait.width}
          height={portrait.height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
          className="h-full w-full object-cover object-top"
        />
      </picture>

      {/* Edge-only fade into #040406 void so foreground typography stays sharp without dimming portrait detail */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "linear-gradient(to right, #040406 0%, rgba(4,4,6,0.68) 16%, rgba(4,4,6,0.12) 38%, transparent 58%)",
            "linear-gradient(to top, #040406 0%, rgba(4,4,6,0.48) 14%, transparent 36%)",
            "linear-gradient(to bottom, rgba(4,4,6,0.45) 0%, transparent 18%)",
          ].join(", "),
        }}
      />
    </div>
  );
}
