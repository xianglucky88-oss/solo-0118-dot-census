export function* fullCells(scan,grid) {
  for(let top=grid.y,row=0;top+grid.pitch<=scan.height;top+=grid.pitch,row++){
    for(let left=grid.x,col=0;left+grid.pitch<=scan.width;left+=grid.pitch,col++)yield {left,top,col,row,size:grid.pitch};
  }
}
export function samplesOf(scan,cell) {
  const values=[];
  for(let y=cell.top;y<cell.top+cell.size;y++)for(let x=cell.left;x<cell.left+cell.size;x++)values.push(scan.pixels[y*scan.width+x]);
  return values;
}
