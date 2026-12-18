// Link preview image for /tours (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Jangsaengpo Whale Culture Village, Ulsan";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1568430462989-44163eb1752f", focus: '50% 50%', kicker: "울산 투어 & 체험", title: "Tours & day trips", sub: "고래마을부터 영남알프스까지" });
}
