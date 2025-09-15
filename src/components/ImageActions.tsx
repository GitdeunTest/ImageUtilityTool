import { useState } from 'react';
import {
  applyGrayscale,
  rotateImage,
  flipImage,
  resizeImage,
  adjustBrightness,
  applyFilter,
  convertFormat,
  compressImage,
  downloadImage
} from '../utils/image';
import CropModal from './CropModal';

type Props = {
  image: File;
  setTransformedUrl: (url: string) => void;
};

export default function ImageActions({ image, setTransformedUrl }: Props) {
  const [width, setWidth] = useState(300);
  const [height, setHeight] = useState(300);
  const [brightness, setBrightness] = useState(100);
  const [filter, setFilter] = useState<'none' | 'sepia' | 'invert' | 'blur'>('none');
  const [format, setFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/png');
  const [quality, setQuality] = useState(80);
  const [cropMode, setCropMode] = useState(false);
  const imageUrl = URL.createObjectURL(image);

  const handle = async (fn: (file: File) => Promise<string>) => {
    const url = await fn(image);
    setTransformedUrl(url);
  };

  return (
    <div className="space-y-6">
      {/* 기본 버튼 */}
      <div className="flex flex-wrap gap-3">
        <button onClick={() => handle(applyGrayscale)} className="action-btn">흑백 변환</button>
        <button onClick={() => handle((f) => rotateImage(f, 90))} className="action-btn">90도 회전</button>
        <button onClick={() => handle((f) => flipImage(f, 'horizontal'))} className="action-btn">좌우 반전</button>
        <button onClick={() => handle((f) => flipImage(f, 'vertical'))} className="action-btn">상하 반전</button>
        <button onClick={() => downloadImage(image)} className="action-btn bg-green-500 hover:bg-green-600">다운로드</button>
      </div>

      {/* 리사이즈 */}
      <div className="flex items-center gap-4 flex-wrap">
        <label className="font-medium">🎯 리사이즈:</label>
        <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input w-20" />px
        <span>x</span>
        <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input w-20" />px
        <button onClick={() => handle((f) => resizeImage(f, width, height))} className="action-btn">적용</button>
      </div>

      {/* 밝기 조절 */}
      <div className="flex items-center gap-4 flex-wrap">
        <label className="font-medium">🌞 밝기:</label>
        <input
          type="range"
          min="0"
          max="200"
          value={brightness}
          onChange={(e) => setBrightness(Number(e.target.value))}
        />
        <span>{brightness}%</span>
        <button onClick={() => handle((f) => adjustBrightness(f, brightness))} className="action-btn">적용</button>
      </div>

      {/* 필터 효과 */}
      <div className="flex items-center gap-4 flex-wrap">
        <label className="font-medium">🎨 필터:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value as any)} className="input">
          <option value="none">없음</option>
          <option value="sepia">세피아</option>
          <option value="invert">색 반전</option>
          <option value="blur">블러</option>
        </select>
        <button onClick={() => handle((f) => applyFilter(f, filter))} className="action-btn">적용</button>
      </div>

      {/* 포맷 변환 */}
      <div className="flex items-center gap-4 flex-wrap">
        <label className="font-medium">📤 포맷 변환:</label>
        <select value={format} onChange={(e) => setFormat(e.target.value as any)} className="input">
          <option value="image/png">PNG</option>
          <option value="image/jpeg">JPG</option>
          <option value="image/webp">WebP</option>
        </select>
        <button onClick={() => handle((f) => convertFormat(f, format))} className="action-btn">변환</button>
      </div>

      {/* 압축 저장 */}
      <div className="flex items-center gap-4 flex-wrap">
        <label className="font-medium">📉 압축률:</label>
        <input
          type="range"
          min={10}
          max={100}
          value={quality}
          onChange={(e) => setQuality(+e.target.value)}
        />
        <span>{quality}%</span>
        <button onClick={() => handle((f) => compressImage(f, quality))} className="action-btn">압축</button>
      </div>

      {/* 자르기 */}
      <div className="flex justify-end">
        <button onClick={() => setCropMode(true)} className="action-btn bg-purple-500 hover:bg-purple-600 text-white">✂️ 자르기</button>
      </div>

      {/* Crop 모달 */}
      {cropMode && (
        <CropModal
          imageUrl={imageUrl}
          onCropDone={(url) => {
            setTransformedUrl(url);
            setCropMode(false);
          }}
          onCancel={() => setCropMode(false)}
        />
      )}
    </div>
  );
}
