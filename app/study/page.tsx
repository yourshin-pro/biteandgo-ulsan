import type { Metadata } from 'next';
import StudyPage from './StudyPage';

export const metadata: Metadata = {
  title: 'Learn Korean in Ulsan · BITE & GO Ulsan',
  description: 'University of Ulsan language school, summer programs, KIIP classes and community Korean classes in Ulsan, compared in one place.',
  openGraph: { type: 'website', siteName: 'BITE & GO Ulsan', url: './', title: "울산에서 한국어 배우기 · Learn Korean in Ulsan", description: 'University of Ulsan language school, summer programs, KIIP classes and community Korean classes in Ulsan, compared in one place.' },
};

export default function Page() {
  return <StudyPage />;
}
