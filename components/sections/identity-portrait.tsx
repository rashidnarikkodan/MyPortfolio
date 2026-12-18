"use client";

import Image from "next/image";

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
      <div className="relative h-full w-full opacity-55 brightness-[0.88] contrast-[1.06] sm:opacity-70 lg:opacity-80">
        {portraitSrc.startsWith("/") ? (
          <Image
            src={portraitSrc}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-top"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={portraitSrc}
            alt={name}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      {/* Seamless editorial edge fades into #040406 void so foreground typography stays razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "linear-gradient(to right, #040406 0%, rgba(4,4,6,0.78) 22%, rgba(4,4,6,0.22) 54%, rgba(4,4,6,0.35) 100%)",
            "linear-gradient(to top, #040406 0%, rgba(4,4,6,0.65) 18%, transparent 48%)",
            "linear-gradient(to bottom, #040406 0%, rgba(4,4,6,0.35) 12%, transparent 32%)",
          ].join(", "),
        }}
      />
    </div>
  );
}
