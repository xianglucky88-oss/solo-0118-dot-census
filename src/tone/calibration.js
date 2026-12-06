import { key } from '../grid/layout.js';
export function calibration(entries,cells) {
  if(!Array.isArray(entries)||entries.length<2||entries.length>32)throw new Error('须给出 2–32 个阶调标尺格');
  const used=new Set();
  const points=entries.map(entry=>{
    if(!entry||!Number.isInteger(entry.col)||!Number.isInteger(entry.row)||!Number.isFinite(entry.tone)||entry.tone<0||entry.tone>255)throw new Error('标尺清单无效');
    const id=key(entry.col,entry.row),cell=cells.get(id);
    if(used.has(id)||!cell||cell.issue)throw new Error('标尺格重复、超界或缺少纸墨证据');
    used.add(id);return {...entry,ink:cell.ink};
  }).sort((a,b)=>a.ink-b.ink);
  if(points.some((p,i)=>i>0&&(p.ink-points[i-1].ink<1e-8||p.tone>=points[i-1].tone)))throw new Error('标尺的墨面和阶调须反向严格单调');
  return points;
}
