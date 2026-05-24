import { ChangeEvent, useState } from 'react';

export default function FileUploadModal() {
  const [fileInfo, setFileInfo] = useState<{
    name: string;
    url: string | null;
  }>({
    name: '파일을 선택해주세요',
    url: ''
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file && file.type === 'application/pdf') {
      const url = URL.createObjectURL(file);
      setFileInfo({ name: file.name, url: url });
    } else {
      alert('pdf 파일만 업로드 가능');
    }
  };

  return (
    <div
      className="relative flex min-h-52 min-w-64 bg-white p-5"
      onClick={(e) => e.stopPropagation()}
    >
      <form className="flex w-full flex-col gap-4">
        <label
          id="file-upload"
          className="flex-1 cursor-pointer bg-gray-200"
        >
          {fileInfo.url && <div>{fileInfo.name} 미리보기 첫표지</div>}
          {fileInfo.name}
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept=".pdf"
            onChange={handleFileChange}
          />
        </label>
        <button type="submit">파일 업로드</button>
      </form>
    </div>
  );
}
