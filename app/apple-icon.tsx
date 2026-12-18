import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#040406",
          backgroundImage:
            "radial-gradient(circle at 75% 25%, rgba(59,130,246,0.35), transparent 60%)",
          color: "#f5f6fa",
          fontSize: 82,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        R
        <span style={{ color: "#3b82f6" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
