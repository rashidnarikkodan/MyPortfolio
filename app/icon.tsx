import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = {
  width: 48,
  height: 48,
};
export const contentType = "image/png";

export default function Icon() {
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
          border: "1px solid rgba(59,130,246,0.45)",
          borderRadius: "10px",
          color: "#f5f6fa",
          fontSize: 22,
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
