import type { Metadata } from 'next';
import Detail from '../../Detail';
import { tours } from '../../tours-all';

export const dynamicParams = false;
export function generateStaticParams() {
  return tours.map((x) => ({ id: x.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const x = tours.find((y) => y.id === id)!;
  const name = x.title.en;
  return { title: `${name} · BITE & GO`, description: x.summary.en };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Detail kind="go" id={id} />;
}
