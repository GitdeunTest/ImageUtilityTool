type Props = {
  image: File;
  transformedUrl: string | null;
};

export default function ImagePreview({ image, transformedUrl }: Props) {
  const imageUrl = transformedUrl || URL.createObjectURL(image);

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-2">🖼 이미지 미리보기</h2>
      <div className="border rounded-md overflow-hidden shadow">
        <img
          src={imageUrl}
          alt="preview"
          className="w-full max-h-[400px] object-contain"
        />
      </div>
    </div>
  );
}
