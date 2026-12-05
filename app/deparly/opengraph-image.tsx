import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Deparly - Tom Renard";

export default function Image() {
  return ogImage({ title: "Deparly", line: "A quote tool for travel agencies, built, launched and run alone.", page: "Deparly" });
}
