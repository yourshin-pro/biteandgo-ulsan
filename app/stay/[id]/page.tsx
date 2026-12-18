import type { Metadata } from 'next';
import Detail from '../../Detail';
import { stays } from '../../stays';

export const dynamicParams = false;
export function generateStaticParams() {
  return stays.map((x) => ({ id: x.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const x = stays.find((y) => y.id === id)!;
  const name = x.name.en;
  return { title: `${name} · BITE & GO`, description: x.summary.en };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Detail kind="stay" id={id} />;
}
