import { sample,options } from '../src/demo/sample.js';
import { readPgm } from '../src/image/pgm.js';
import { restore } from '../src/restore/restore.js';
import { field } from './common/dom.js';
import { handle,showNotice } from './common/notice.js';
import { readFile,readJSON } from './common/import.js';
import { drawImage,coordinates } from './canvases.js';
import { loadGrid,readGrid } from './settings.js';
import { inspectPoint } from './inspection.js';
import { bindDownloads } from './artifacts.js';
let input=sample(),calibration=options.calibration,result,pendingScan,pendingScale;
function renderOutput(){
  const {width,height,pixels,mask}=result.output;
  drawImage(field('restored'),width,height,field('show-mask').checked?mask:pixels);
}
function redraw(image,points){
  const restored=restore(image,{grid:readGrid(),calibration:points});
  input=image;calibration=points;result=restored;pendingScan=null;pendingScale=null;
  const {width,height,pixels}=result.source;
  drawImage(field('original'),width,height,pixels,result.grid);renderOutput();
  field('inspection').textContent='尚未选择网格。';
  if(result.grid.mode==='estimate'){field('x').value=result.grid.x;field('y').value=result.grid.y;}
  showNotice(`相位 (${result.grid.x}, ${result.grid.y}) · ${result.counts['已复原']??0} / ${result.cells.size} 格有可用阶调`);
}
field('original').addEventListener('click',event=>inspectPoint(field('inspection'),result,coordinates(event.currentTarget,event)));
field('settings').addEventListener('submit',handle(event=>{event.preventDefault();redraw(pendingScan??input,pendingScale??calibration);}));
field('scan').addEventListener('change',handle(async event=>{
  const file=await readFile(event.target);
  if(file){pendingScan=readPgm(new Uint8Array(await file.arrayBuffer()));showNotice('已读取扫描。填写网格参数后点击复原。');}
}));
field('chart').addEventListener('change',handle(async event=>{
  const points=await readJSON(event.target);
  if(points!==null){pendingScale=points;showNotice('已读取标尺。点击复原应用扫描与标尺。');}
}));
field('sample').addEventListener('click',handle(()=>{
  field('scan').value='';field('chart').value='';loadGrid(options.grid);redraw(sample(),options.calibration);
}));
field('show-mask').addEventListener('change',renderOutput);
bindDownloads(()=>({result,calibration}));
loadGrid(options.grid);redraw(input,calibration);
