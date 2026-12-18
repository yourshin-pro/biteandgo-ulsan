// Link preview image for /events (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Simni Bamboo Forest, Taehwagang";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1722138125260-bd73fc1baca0", focus: '50% 50%', kicker: "지금 울산에서", title: "Festivals in Ulsan", sub: "축제 · 공연 · 해맞이 일정 한눈에" });
}
