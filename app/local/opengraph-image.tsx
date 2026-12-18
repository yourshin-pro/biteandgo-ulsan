// Link preview image for /local (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Ganwoljae silver grass, Yeongnam Alps";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1767942732486-0e15bd9a5818", focus: '50% 50%', script: "Must-see", hook: "대왕암 · 십리대숲 · 간절곶", gate: 'LOCAL' });
}
