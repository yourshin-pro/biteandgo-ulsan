import type { Metadata } from 'next';
import StudyPage from './StudyPage';

export const metadata: Metadata = {
  title: 'Learn Korean in Ulsan · BITE & GO Ulsan',
  description: 'University of Ulsan language school, summer programs, free KIIP classes and community Korean classes in Ulsan, compared in one place.',
};

export default function Page() {
  return <StudyPage />;
}
