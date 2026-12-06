export function inkThreshold(levels,ratio=0.48) {
  if(!(ratio>0&&ratio<1))throw new Error('分墨阈值比例须大于 0 且小于 1');
  return levels.black+levels.contrast*ratio;
}
