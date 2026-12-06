export function phaseScores(scan,axis,pitch) {
  const bins=Array.from({length:pitch},()=>({score:0,count:0}));
  const horizontal=axis==='x';
  for(let y=0;y<scan.height;y++)for(let x=0;x<scan.width;x++){
    const coordinate=horizontal?x:y;
    if(coordinate===0)continue;
    const i=y*scan.width+x,previous=scan.pixels[i-(horizontal?1:scan.width)];
    const value=scan.pixels[i],bin=bins[coordinate%pitch];
    bin.score+=Math.min(previous,value)/255;
    bin.count++;
  }
  return bins.map((bin,offset)=>({offset,score:bin.count?bin.score/bin.count:0})).sort((a,b)=>b.score-a.score||a.offset-b.offset);
}
