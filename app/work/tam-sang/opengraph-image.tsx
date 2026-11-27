import { caseOgAlt, caseOgImage, ogSize } from "@/lib/caseOgImage";

// The link preview for this page (see lib/caseOgImage.tsx)
export const alt = caseOgAlt("/work/tam-sang");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseOgImage("/work/tam-sang");
}
