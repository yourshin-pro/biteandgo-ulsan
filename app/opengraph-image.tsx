// Link preview image for / (see app/og.tsx).
import { ogCard } from './og';

export const alt = "Sunrise over the sea at Ganjeolgot, Ulsan";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1444356751607-31f0fd2714f1", focus: '50% 60%', kicker: "울산 로컬 여행", title: "Ulsan, like a local.", sub: "맛집 · 투어 · 숙소 · 교통을 4개 언어로" });
}
