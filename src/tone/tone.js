export function calibratedTone(ink,points) {
  if(ink<points[0].ink-1e-8||ink>points.at(-1).ink+1e-8)return null;
  const next=points.findIndex(p=>p.ink>=ink);
  if(next===0)return points[0].tone;
  if(next<0)return points.at(-1).tone;
  const left=points[next-1],right=points[next];
  return left.tone+(right.tone-left.tone)*(ink-left.ink)/(right.ink-left.ink);
}
