import { loadImage, getBlobUrl } from './loader';

export const applyFilter = async (
  file: File,
  type: 'none' | 'sepia' | 'invert' | 'blur'
): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d')!;

  const filters: Record<string, string> = {
    none: 'none',
    sepia: 'sepia(1)',
    invert: 'invert(1)',
    blur: 'blur(4px)',
  };

  ctx.filter = filters[type] || 'none';
  ctx.drawImage(img, 0, 0);
  return await getBlobUrl(canvas);
};
