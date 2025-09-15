// 공통 유틸: 이미지 로딩
const loadImage = (file: File): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// 공통 유틸: Blob URL 반환
const getBlobUrl = (canvas: HTMLCanvasElement): Promise<string> => {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(URL.createObjectURL(blob));
      }
    }, 'image/png');
  });
};

export const applyGrayscale = async (file: File): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
    data[i] = data[i + 1] = data[i + 2] = avg;
  }

  ctx.putImageData(imageData, 0, 0);
  return await getBlobUrl(canvas);
};

export const rotateImage = async (file: File, angle: number): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  if (angle % 180 === 0) {
    canvas.width = img.width;
    canvas.height = img.height;
  } else {
    canvas.width = img.height;
    canvas.height = img.width;
  }

  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((angle * Math.PI) / 180);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);

  return await getBlobUrl(canvas);
};

export const flipImage = async (
  file: File,
  direction: 'horizontal' | 'vertical'
): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d')!;

  if (direction === 'horizontal') {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  } else {
    ctx.translate(0, canvas.height);
    ctx.scale(1, -1);
  }

  ctx.drawImage(img, 0, 0);
  return await getBlobUrl(canvas);
};

export const resizeImage = async (
  file: File,
  width: number,
  height: number
): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, width, height);
  return await getBlobUrl(canvas);
};

export const adjustBrightness = async (
  file: File,
  brightnessPercent: number
): Promise<string> => {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d')!;
  ctx.filter = `brightness(${brightnessPercent}%)`;
  ctx.drawImage(img, 0, 0);
  return await getBlobUrl(canvas);
};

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

export const downloadImage = async (file: File) => {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
};
