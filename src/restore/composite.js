import { reconstruct } from './reconstruct.js';
import { toneGrid } from './tone-grid.js';
export function composite(scan,grid,cells) {
  const gridTones = toneGrid(scan,grid,cells);
  const pixels=new Uint8Array(scan.size),mask=new Uint8Array(scan.size);
  for(let i=0;i<pixels.length;i++){
    const value=reconstruct(i%scan.width,Math.floor(i/scan.width),grid,gridTones);
    pixels[i]=value===null?scan.pixels[i]:Math.round(value);
    mask[i]=value===null?0:255;
  }
  return {width:scan.width,height:scan.height,pixels,mask};
}
