// Link preview image for /study (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "University campus";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1777731476530-bd4e64645d16", focus: '50% 50%', script: "Study abroad in", hook: "울산에서 한국어 배우기", gate: 'STUDY' });
}
