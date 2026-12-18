"use client";

interface IdentityPortraitProps {
  portraitSrc: string | null;
  name: string;
}

export function IdentityPortrait({ portraitSrc, name }: IdentityPortraitProps) {
  if (!portraitSrc) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full overflow-hidden select-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={portraitSrc}
        alt={name}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        draggable={false}
        className="h-full w-full object-cover object-top"
      />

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
