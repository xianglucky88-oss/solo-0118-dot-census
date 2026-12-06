import { imageShape } from './shape.js';
const whitespace=byte=>byte===32||byte===9||byte===10||byte===13||byte===11||byte===12;
const recognizedAscii=new TextDecoder('ascii');
export function readPgm(bytes) {
  let at=0;
  function token(){
    while(at<bytes.length){
      if(whitespace(bytes[at])){at++;continue;}
      if(bytes[at]!==35)break;
      while(at<bytes.length&&bytes[at]!==10&&bytes[at]!==13)at++;
    }
    const start=at;
    while(at<bytes.length&&!whitespace(bytes[at])&&bytes[at]!==35)at++;
    return recognizedAscii.decode(bytes.subarray(start,at));
  }
  if(token()!=='P5')throw new Error('需使用二进制 P5 PGM');
  const w=token(),h=token();
  if(!/^\d{1,6}$/u.test(w)||!/^\d{1,6}$/u.test(h)||token()!=='255')throw new Error('PGM 尺寸头或最大灰度无效');
  if(!whitespace(bytes[at]))throw new Error('PGM 缺少栅格分隔符');
  const dims=imageShape({width:Number(w),height:Number(h)});
  at+=bytes[at]===13&&bytes[at+1]===10&&bytes.length-at===dims.size+2?2:1;
  if(bytes.length-at!==dims.size)throw new Error('PGM 栅格长度不符');
  return {...dims,pixels:bytes.slice(at)};
}
export function writePgm({width,height,pixels}) {
  const dims=imageShape({width,height});
  if (!(pixels instanceof Uint8Array)||pixels.length!==dims.size)throw new Error('输出灰度数据无效');
  const head=new TextEncoder().encode(`P5\n${width} ${height}\n255\n`);
  const bytes=new Uint8Array(head.length+pixels.length);bytes.set(head);bytes.set(pixels,head.length);return bytes;
}
