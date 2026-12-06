export function toneOptions(overrides={}) {
  const options={thresholdRatio:0.48,minContrast:32,maxAmbiguity:0.22,...overrides};
  if(!(options.thresholdRatio>0&&options.thresholdRatio<1)||!(options.minContrast>0&&options.minContrast<=255)||!(options.maxAmbiguity>=0&&options.maxAmbiguity<=1))throw new Error('纸墨判定参数超出范围');
  return options;
}
