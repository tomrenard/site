import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Tom Renard, Senior Product Engineer";

export default function Image() {
  return ogImage({
    title: "Tom Renard",
    line: "Senior Product Engineer in Berlin. Builds products end to end. Built Deparly on his own time.",
    page: "About",
  });
}
