import { writePgm } from '../src/image/pgm.js';
import { evidenceCsv,maskPgm,restoredPgm } from '../src/restore/export.js';
import { field } from './common/dom.js';
import { download } from './common/download.js';
export function bindDownloads(current){
  const binary='image/x-portable-graymap';
  const outputs={
    samples:['ink-scale.json',()=>JSON.stringify(current().calibration,null,2),'application/json'],
    source:['scan.pgm',()=>writePgm(current().result.source),binary],
    output:['continuous-tone.pgm',()=>restoredPgm(current().result),binary],
    mask:['evidence-mask.pgm',()=>maskPgm(current().result),binary],
    csv:['cell-evidence.csv',()=>evidenceCsv(current().result),'text/csv'],
  };
  for(const [id,[name,content,mime]] of Object.entries(outputs))field(id).addEventListener('click',()=>download(name,content(),mime));
}
