import type { Metadata } from 'next';
import ShopItem from '../ShopItem';
import { products } from '../products';

export const dynamicParams = false;
export function generateStaticParams() {
  return products.filter((p) => !p.link).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = products.find((x) => x.id === id)!;
  return { title: `${p.name.en} · BITE & GO Ulsan shop`, description: p.sum.en };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ShopItem id={id} />;
}
