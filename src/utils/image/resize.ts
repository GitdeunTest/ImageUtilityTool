import { loadImage, getBlobUrl } from './loader';

export const resizeImage = async (file: File, width: number, height: number): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, width, height);
  return await getBlobUrl(canvas);
};
