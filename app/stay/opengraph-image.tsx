// Link preview image for /stay (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Hotel room";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1776876648949-63ccabf63b10", focus: '50% 50%', script: "Sweet dreams in", hook: "바다 앞 숙소 20곳", gate: 'STAY' });
}
