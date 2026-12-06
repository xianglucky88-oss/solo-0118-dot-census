function toneOrCenter(tone, center) {
  return Number.isNaN(tone) ? center : tone;
}

export function reconstruct(x, y, grid, { tones, stride, columns, rows }) {
  const ownerCol = Math.floor((x - grid.x) / grid.pitch);
  const ownerRow = Math.floor((y - grid.y) / grid.pitch);
  if (ownerCol < 0 || ownerCol >= columns || ownerRow < 0 || ownerRow >= rows) return null;
  const center = tones[(ownerRow + 1) * stride + ownerCol + 1];
  if (Number.isNaN(center)) return null;
  const u = (x + 0.5 - grid.x) / grid.pitch - 0.5;
  const v = (y + 0.5 - grid.y) / grid.pitch - 0.5;
  const col = Math.floor(u);
  const row = Math.floor(v);
  const tx = u - col;
  const ty = v - row;
  const topLeft = (row + 1) * stride + col + 1;
  const bottomLeft = topLeft + stride;
  return toneOrCenter(tones[topLeft], center) * ((1 - tx) * (1 - ty))
    + toneOrCenter(tones[topLeft + 1], center) * (tx * (1 - ty))
    + toneOrCenter(tones[bottomLeft], center) * ((1 - tx) * ty)
    + toneOrCenter(tones[bottomLeft + 1], center) * (tx * ty);
}
