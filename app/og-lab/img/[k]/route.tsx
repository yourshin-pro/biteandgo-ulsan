import { ogCard } from '../../../og';
import { cands } from '../../cands';
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() { return cands.map(c => ({ k: c.k + '.png' })); }
export async function GET(_: Request, { params }: { params: Promise<{ k: string }> }) {
  const { k } = await params;
  const c = cands.find(x => x.k + '.png' === k)!;
  return ogCard({ theme: c.theme, photo: c.photo, focus: c.focus, script: c.script, hook: c.hook, gate: c.gate });
}
