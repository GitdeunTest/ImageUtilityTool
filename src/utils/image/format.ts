import { loadImage } from './loader';

export const convertFormat = async (
  file: File,
  format: 'image/png' | 'image/jpeg' | 'image/webp'
): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0);

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(URL.createObjectURL(blob));
      },
      format,
      1
    );
  });
};
