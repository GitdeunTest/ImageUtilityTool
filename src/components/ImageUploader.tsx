type Props = {
  setImage: (file: File | null) => void;
};

export default function ImageUploader({ setImage }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImage(file);
    } else {
      alert('이미지 파일만 업로드 가능합니다.');
    }
  };

  return (
    <div className="mb-6">
      <label className="block mb-2 font-semibold">📂 이미지 업로드</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4
          file:rounded-lg file:border-0 file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
      />
    </div>
  );
}
