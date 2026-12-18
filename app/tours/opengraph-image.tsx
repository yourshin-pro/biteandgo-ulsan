// Link preview image for /tours (see app/og.tsx).
import { ogCard } from '../og';

export const alt = "Jangsaengpo Whale Culture Village, Ulsan";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return ogCard({ theme: 'ulsan', photo: "photo-1568430462989-44163eb1752f", focus: '50% 50%', script: "Let's explore", hook: "고래 보러 장생포 가자", gate: 'GO' });
}
