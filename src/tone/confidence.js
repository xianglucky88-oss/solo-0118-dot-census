export function confidence(evidence,options) {
  if(evidence.contrast<options.minContrast)return '纸墨低对比';
  if(evidence.ambiguous>options.maxAmbiguity)return '纸墨分界歧义';
  return null;
}
