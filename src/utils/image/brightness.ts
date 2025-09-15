import { loadImage, getBlobUrl } from './loader';

export const adjustBrightness = async (file: File, brightnessPercent: number): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d')!;
  ctx.filter = `brightness(${brightnessPercent}%)`;
  ctx.drawImage(img, 0, 0);
  return await getBlobUrl(canvas);
};
