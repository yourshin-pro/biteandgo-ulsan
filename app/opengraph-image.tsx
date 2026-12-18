// Link preview image for / (see app/og.tsx).
import { ogCard } from './og';

export const alt = "Daewangam Park, Ulsan";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1602227019790-94cf15ae215e", focus: '60% 50%', script: "Greetings from", hook: "바다 보러, 울산 가볼까?", gate: 'ALL' });
}
