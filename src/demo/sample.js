const ordered=Array.from({length:64},(_,i)=>({i,x:i%8-3.5,y:Math.floor(i/8)-3.5})).sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y)||a.i-b.i);
const ranks=[];ordered.forEach((point,i)=>{ranks[point.i]=i;});
export const options={grid:{pitch:8,mode:'estimate'},calibration:[{col:0,row:0,tone:223},{col:1,row:0,tone:52}]};
export const sampleOrigin={x:3,y:5};
export function sample(){
  const {x:originX,y:originY}=sampleOrigin,width=167,height=105;
  const pixels=new Uint8Array(width*height);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const col=Math.floor((x-originX)/8),row=Math.floor((y-originY)/8),i=y*width+x;
    const white=225-Math.round(x/15)+((x*7+y*13)%5);
    if(col<0||row<0||col>19||row>11){pixels[i]=white;continue;}
    const localX=x-originX-col*8,localY=y-originY-row*8;
    let ink=11+Math.round(13*(1+Math.sin(col/4)*Math.cos(row/3)));
    if(row===0&&col===0)ink=8;
    if(row===0&&col===1)ink=39;
    if(col>=12&&col<=14&&row>=6&&row<=8){pixels[i]=161+(i%5);continue;}
    if(col===17&&row===4)ink=5;
    pixels[i]=ranks[localY*8+localX]<ink?29+(i%6):white;
  }
  return {width,height,pixels};
}
