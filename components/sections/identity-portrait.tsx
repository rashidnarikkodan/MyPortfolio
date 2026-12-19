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
      className="pointer-events-none relative h-full w-full select-none"
      style={{
        maskImage: "linear-gradient(to top, transparent 0%, black 26%)",
        WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 26%)",
      }}
    >
      <picture
        className="block h-full w-full"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 16%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 16%)",
        }}
      >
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
    </div>
  );
}
