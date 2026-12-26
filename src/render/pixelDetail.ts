import { isRecord, loadJson, saveJson } from '../save';
import { SHORT_SIDE, TOWN_PPU } from './pixelMetrics';

export { SHORT_SIDE, TOWN_PPU };

const SAVE_KEY = 'pixel.v1';

interface PixelSave {
  detail: boolean;
}

function isSave(value: unknown): value is PixelSave {
  return isRecord(value) && typeof value.detail === 'boolean';
}

let detail = loadJson(SAVE_KEY, { detail: false }, isSave).detail;

export function pixelDetail(): boolean {
  return detail;
}

export function setPixelDetail(next: boolean): void {
  detail = next;
  saveJson(SAVE_KEY, { detail });
}

export function shortSideTarget(): number {
  return detail ? SHORT_SIDE.detail : SHORT_SIDE.current;
}

export function townPixelsPerUnit(): number {
  return detail ? TOWN_PPU.detail : TOWN_PPU.current;
}
