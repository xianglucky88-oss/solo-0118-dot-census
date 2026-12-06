import { field } from './common/dom.js';
export function loadGrid(grid){
  field('pitch').value=grid.pitch;field('mode').value=grid.mode;field('x').value=grid.x??0;field('y').value=grid.y??0;
}
export const readGrid=()=>({pitch:field('pitch').valueAsNumber,mode:field('mode').value,x:field('x').valueAsNumber,y:field('y').valueAsNumber});
