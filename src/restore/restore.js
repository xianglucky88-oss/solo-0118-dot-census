import { scan } from '../image/scan.js';
import { gridSettings,key } from '../grid/layout.js';
import { estimatePhase } from '../grid/phase.js';
import { fullCells,samplesOf } from '../grid/cells.js';
import { toneOptions } from '../tone/options.js';
import { coverage } from '../tone/coverage.js';
import { confidence } from '../tone/confidence.js';
import { calibration } from '../tone/calibration.js';
import { calibratedTone } from '../tone/tone.js';
import { composite } from './composite.js';
import { summaries } from './profile.js';
export function restore(input,options={}) {
  const source=scan(input),grid=estimatePhase(source,gridSettings(options.grid)),cfg=toneOptions(options);
  if(grid.mode==='estimate'&&Math.min(grid.gapX,grid.gapY)<0.005)throw new Error('网格相位证据不足，可填写实测固定相位');
  const cells=new Map();
  for(const cell of fullCells(source,grid)){
    const evidence=coverage(samplesOf(source,cell),cfg);
    cells.set(key(cell.col,cell.row),{...cell,...evidence,issue:confidence(evidence,cfg),tone:null});
  }
  const points=calibration(options.calibration,cells);
  for(const cell of cells.values()){
    if(cell.issue)continue;
    cell.tone=calibratedTone(cell.ink,points);
    if(cell.tone===null)cell.issue='超出标尺';
  }
  return {source,grid,points,cells,counts:summaries(cells),output:composite(source,grid,cells)};
}
