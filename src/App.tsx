import { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import ImagePreview from './components/ImagePreview';
import ImageActions from './components/ImageActions';

export default function App() {
  const [image, setImage] = useState<File | null>(null);
  const [transformedUrl, setTransformedUrl] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 text-gray-800 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-4xl font-bold mb-6 flex items-center gap-2">
          🖼 <span>이미지 변환 도구</span>
        </h1>

        <ImageUploader setImage={setImage} />

        {image && (
          <>
            <ImagePreview image={image} transformedUrl={transformedUrl} />
            <ImageActions image={image} setTransformedUrl={setTransformedUrl} />
          </>
        )}
      </div>
    </div>
  );
}
