export function imageShape({width,height}) {
  if(!Number.isInteger(width)||!Number.isInteger(height)||width<8||height<8||width*height>400_000)throw new Error('扫描图至少 8 × 8，且最多 400,000 像素');
  return {width,height,size:width*height};
}
