// Link preview image for /events (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Golden hour by the Taehwa River, Ulsan";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1780480773383-508768e0e6c1", focus: '50% 50%', script: "Tonight in", hook: "축제 · 해맞이, 지금 울산에서", gate: 'EVENTS' });
}
