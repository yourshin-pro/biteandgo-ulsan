// Link preview image for /ride (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Orange Korean taxi";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1544011527-fcef363fb7ac", focus: '50% 50%', script: "Getting around", hook: "택시 · 버스 · KTX 한눈에", gate: 'RIDE' });
}
