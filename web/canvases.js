export function drawImage(canvas,width,height,pixels,grid){
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(width,height);
  pixels.forEach((n,i)=>image.data.set([n,n,n,255],i*4));
  ctx.putImageData(image,0,0);
  if(grid){
    ctx.fillStyle='rgba(125,83,39,.45)';
    for(let i=grid.x;i<width;i+=grid.pitch)ctx.fillRect(i,0,1,height);
    for(let i=grid.y;i<height;i+=grid.pitch)ctx.fillRect(0,i,width,1);
  }
}
export function coordinates(canvas,event){
  const rect=canvas.getBoundingClientRect();
  const x=(event.clientX-rect.left-canvas.clientLeft)/canvas.clientWidth;
  const y=(event.clientY-rect.top-canvas.clientTop)/canvas.clientHeight;
  return {x:Math.floor(x*canvas.width),y:Math.floor(y*canvas.height)};
}
