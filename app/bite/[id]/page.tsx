import type { Metadata } from 'next';
import Detail from '../../Detail';
import { bites } from '../../bites-all';

export const dynamicParams = false;
export function generateStaticParams() {
  return bites.map((x) => ({ id: x.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const x = bites.find((y) => y.id === id)!;
  const name = x.name.en;
  return { title: `${name} · BITE & GO`, description: x.summary.en };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Detail kind="bite" id={id} />;
}
