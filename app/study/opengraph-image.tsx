// Link preview image for /study (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "University campus";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1777731476530-bd4e64645d16", focus: '50% 50%', kicker: "울산에서 한국어 배우기", title: "Learn Korean in Ulsan", sub: "어학당 · KIIP · 가족센터 수업 비교" });
}
