export function referenceLevels(values) {
  const sorted=[...values].sort((a,b)=>a-b);
  const white=sorted[Math.floor((sorted.length-1)*0.92)],black=sorted[Math.floor((sorted.length-1)*0.06)];
  return {white,black,contrast:white-black};
}
