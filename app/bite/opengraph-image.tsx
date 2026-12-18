// Link preview image for /bite (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Korean table spread";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1761303506087-9788d0a98e87", focus: '50% 50%', script: "Eat like a local in", hook: "언양불고기부터 정자 대게까지", gate: 'BITE' });
}
