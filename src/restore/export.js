import { writePgm } from '../image/pgm.js';
export const restoredPgm=result=>writePgm(result.output);
export const maskPgm=result=>writePgm({...result.output,pixels:result.output.mask});
export function evidenceCsv(result) {
  const rows=[...result.cells.values()].map(c=>[c.col,c.row,c.left,c.top,c.ink.toFixed(5),c.contrast,c.ambiguous.toFixed(5),c.tone?.toFixed(4)??'',c.issue??'已复原'].join(','));
  return ['col,row,source_x,source_y,ink_fraction,contrast,ambiguous_fraction,calibrated_tone,status',...rows].join('\n')+'\n';
}
