import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Tom Renard, Senior Fullstack Product Engineer";

export default function Image() {
  return ogImage({
    title: "Tom Renard",
    line: "Senior Fullstack Product Engineer in Berlin. Builds products end to end, LLM features included. Built and runs Deparly.",
    page: "About",
  });
}
