// Link preview image for /ride (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Orange Korean taxi";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1544011527-fcef363fb7ac", focus: '50% 50%', kicker: "울산 교통 가이드", title: "Getting around Ulsan", sub: "택시 카드 · 버스 · KTX 한눈에" });
}
