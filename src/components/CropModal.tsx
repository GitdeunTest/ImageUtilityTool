import Cropper from 'react-easy-crop';
import { useState } from 'react';

type Props = {
  imageUrl: string;
  onCropDone: (croppedBlobUrl: string) => void;
  onCancel: () => void;
};

export default function CropModal({ imageUrl, onCropDone, onCancel }: Props) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const createCroppedImage = async () => {
    const image = new Image();
    image.src = imageUrl;

    await new Promise((resolve) => (image.onload = resolve));

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const { width, height, x, y } = croppedAreaPixels;

    canvas.width = width;
    canvas.height = height;

    ctx.drawImage(image, x, y, width, height, 0, 0, width, height);

    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        onCropDone(url);
      }
    }, 'image/png');
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-xl relative">
        <h2 className="text-xl font-semibold mb-4">자르기</h2>
        <div className="relative w-full h-80 bg-gray-100">
          <Cropper
            image={imageUrl}
            crop={crop}
            zoom={zoom}
            aspect={1}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, croppedPixels) => setCroppedAreaPixels(croppedPixels)}
          />
        </div>

        <div className="mt-4 flex justify-between">
          <button onClick={onCancel} className="btn bg-gray-300 text-gray-800">취소</button>
          <button onClick={createCroppedImage} className="btn bg-blue-500 text-white">자르기 완료</button>
        </div>
      </div>
    </div>
  );
}
