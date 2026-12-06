import { cellAt } from '../src/grid/layout.js';
import { cellEvidence } from '../src/restore/profile.js';
import { drawTable } from './common/table.js';
export function inspectPoint(host,result,{x,y}){
  const {col,row}=cellAt(x,y,result.grid),c=cellEvidence(result,col,row);
  if(!c){host.textContent='所选位置没有完整网格。';return;}
  drawTable(host,['列','行','墨面积','对比','阈值邻域','复原阶调','结论'],[[col,row,`${(c.ink*100).toFixed(1)}%`,c.contrast,`${(c.ambiguous*100).toFixed(1)}%`,c.tone?.toFixed(2),c.issue??'已复原']]);
}
