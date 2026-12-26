/** Integer nearest-neighbour scale. Never below 2 so art pixels stay chunky. */
export function pixelScale(drawMin: number, shortSide: number): number {
  return Math.max(2, Math.round(drawMin / shortSide));
}
