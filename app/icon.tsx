import { ImageResponse } from "next/og";
import { BrandMonogramSvg } from "@/lib/brand-icon";

export const dynamic = "force-static";
export const size = {
  width: 144,
  height: 144,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<BrandMonogramSvg size={size.width} />, { ...size });
}
