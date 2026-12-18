import type { Metadata } from 'next';
import EventDetail from '../EventDetail';
import { events } from '../../events';

export const dynamicParams = false;
export function generateStaticParams() {
  return events.map((x) => ({ id: x.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const x = events.find((y) => y.id === id)!;
  return { title: `${x.title.en} · BITE & GO Ulsan`, description: x.sum.en };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EventDetail id={id} />;
}
