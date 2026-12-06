import { phaseScores } from './grid-score.js';
export function estimatePhase(scan,grid) {
  if(grid.mode==='fixed')return {...grid,gapX:null,gapY:null};
  const x=phaseScores(scan,'x',grid.pitch), y=phaseScores(scan,'y',grid.pitch);
  return {...grid,x:x[0].offset,y:y[0].offset,gapX:x[0].score-x[1].score,gapY:y[0].score-y[1].score};
}
