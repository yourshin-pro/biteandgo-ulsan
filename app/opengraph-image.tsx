// Link preview image for / (see app/og.tsx).
import { ogCard } from './og';

export const alt = "Sunrise over the sea, Ulsan";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1444356751607-31f0fd2714f1", focus: '50% 60%', script: "Greetings from", hook: "해 뜨는 도시, 울산 가볼까?", gate: 'ALL' });
}
