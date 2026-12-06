import { imageShape } from './shape.js';
export function scan(input) {
  const bounds=imageShape(input);
  const pixels=input.pixels;
  if((!Array.isArray(pixels)&&!(pixels instanceof Uint8Array))||pixels.length!==bounds.size||pixels.some(value=>!Number.isInteger(value)||value<0||value>255))throw new Error('灰度数据须按行排列，每个值为 0–255 的整数');
  return {...bounds,pixels};
}
