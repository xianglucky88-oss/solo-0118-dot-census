import { fullCells } from '../grid/cells.js';
import { key } from '../grid/layout.js';

export function toneGrid(scan, grid, cells) {
  // The padded border represents incomplete cells outside the calibrated grid.
  const columns = Math.max(0, Math.floor((scan.width - grid.x) / grid.pitch));
  const rows = Math.max(0, Math.floor((scan.height - grid.y) / grid.pitch));
  const stride = columns + 2;
  const tones = new Float64Array(stride * (rows + 2)).fill(NaN);
  for (const { col, row } of fullCells(scan, grid)) {
    const tone = cells.get(key(col, row))?.tone;
    if (tone != null) tones[(row + 1) * stride + col + 1] = tone;
  }
  return { tones, stride, columns, rows };
}
