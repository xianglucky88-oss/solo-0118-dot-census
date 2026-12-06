export function gridSettings(input={}) {
  const pitch=input.pitch??8, mode=input.mode??'estimate';
  if(!Number.isInteger(pitch)||pitch<4||pitch>16||!['estimate','fixed'].includes(mode))throw new Error('周期须为 4–16 像素，且相位模式须有效');
  if(mode==='fixed'&&![input.x,input.y].every(n=>Number.isInteger(n)&&n>=0&&n<pitch))throw new Error('固定相位超出网格周期');
  return {pitch,mode,x:input.x,y:input.y};
}
export const key=(col,row)=>`${col},${row}`;
export const cellAt=(x,y,grid)=>({col:Math.floor((x-grid.x)/grid.pitch),row:Math.floor((y-grid.y)/grid.pitch)});
