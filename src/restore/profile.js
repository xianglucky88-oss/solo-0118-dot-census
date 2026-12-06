import { key } from '../grid/layout.js';
export function cellEvidence(result,col,row) {
  return result.cells.get(key(col,row))??null;
}
export const summaries=cells=>[...cells.values()].reduce((counts,cell)=>{const k=cell.issue??'已复原';counts[k]=(counts[k]??0)+1;return counts;},{});
