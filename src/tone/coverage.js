import { referenceLevels } from './paper.js';
import { inkThreshold } from './threshold.js';
export function coverage(values,options) {
  const levels=referenceLevels(values);
  const threshold=inkThreshold(levels,options.thresholdRatio);
  let ink=0,ambiguous=0;
  const margin=Math.max(2,levels.contrast*0.07);
  for(const value of values){if(value<threshold)ink++;if(Math.abs(value-threshold)<=margin)ambiguous++;}
  return {...levels,threshold, ink:ink/values.length,ambiguous:ambiguous/values.length};
}
