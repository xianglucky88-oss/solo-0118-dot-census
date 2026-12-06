import { sample, options, sampleOrigin } from './sample.js';
import { restore } from '../restore/restore.js';
import { maskPgm,restoredPgm,evidenceCsv } from '../restore/export.js';
import { readPgm,writePgm } from '../image/pgm.js';
import { cellEvidence } from '../restore/profile.js';
import { coverage } from '../tone/coverage.js';
import { toneOptions } from '../tone/options.js';
import { calibratedTone } from '../tone/tone.js';
const run=()=>restore(sample(),options);
export const cases={
  phase(a){const r=run();a.equal(r.grid.x,sampleOrigin.x);a.equal(r.grid.y,sampleOrigin.y);return {x:r.grid.x,y:r.grid.y};},
  coverage(a){const c=coverage([15,15,15,230,230,230,230,230],toneOptions());a.equal(c.ink,3/8);return {ink:c.ink};},
  calibration(a){const r=run();a.equal(cellEvidence(r,0,0).tone,223);a.equal(cellEvidence(r,1,0).tone,52);a.equal(calibratedTone((r.points[0].ink+r.points[1].ink)/2,r.points),137.5);return {points:r.points.length};},
  gap(a){const r=run(),c=cellEvidence(r,12,6),i=c.top*r.source.width+c.left;a.equal(c.issue,'纸墨低对比');a.equal(r.output.mask[i],0);a.equal(r.output.pixels[i],r.source.pixels[i]);return {status:c.issue};},
  outOfRange(a){const r=run();a.equal(cellEvidence(r,17,4).issue,'超出标尺');return {tone:cellEvidence(r,17,4).tone};},
  bounds(a){const r=run();a.equal(r.cells.size,240);a.equal(r.output.mask[0],0);a.equal(r.output.mask.at(-1),0);return {cells:r.cells.size};},
  smoothing(a){const r=run(),c=cellEvidence(r,3,2);const at=c.top*r.source.width+c.left;a.equal(r.output.mask[at],255);a.ok(r.output.pixels[at]>52&&r.output.pixels[at]<223);return {value:r.output.pixels[at]};},
  exports(a){const r=run(),p=readPgm(restoredPgm(r)),m=readPgm(maskPgm(r));a.deepEqual(p.pixels,r.output.pixels);a.deepEqual(m.pixels,r.output.mask);a.equal(evidenceCsv(r).trim().split('\n').length,241);return {width:p.width,height:p.height};},
  pgmWhitespace(a){const image={width:8,height:8,pixels:new Uint8Array(64).fill(10)};a.deepEqual(readPgm(writePgm(image)).pixels,image.pixels);a.throws(()=>readPgm(writePgm(image).slice(0,-1)),/长度/);return {first:image.pixels[0]};},
  rejects(a){a.throws(()=>restore(sample(),{...options,calibration:options.calibration.map(x=>({...x,tone:12}))}),/单调/);a.throws(()=>restore({...sample(),pixels:new Uint8Array(167*105).fill(200)},options),/相位/);return {rejected:2};},
};
