import { ChangeEvent, useState } from 'react';

export default function FileUploadModal() {
  const [fileInfo, setFileInfo] = useState<{
    name: string;
    url: string | null;
    file?: File;
  }>({
    name: '파일을 선택해주세요',
    url: '',
    file: undefined
  });

  // 선택한 파일명, 첫 표지 미리보기
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file && file.type === 'application/pdf') {
      const url = URL.createObjectURL(file);
      setFileInfo({ name: file.name, url: url, file: file });
    } else {
      alert('pdf 파일만 업로드 가능');
    }
  };

  // 파일 전송(업로드)
  const handleSubmitFile = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!fileInfo.file) return alert('업로드한 파일을 확인해주세요');

    const formData = new FormData();
    formData.append('file', fileInfo.file);

    try {
      console.log('파일 업로드 버튼 클릭');
      // await fetch('파일 업로드 api 호출');
    } catch (error) {
      console.error('파일 업로드 실패', error);
    }
  };

  return (
    <div
      className="relative flex min-h-52 min-w-64 bg-white p-5"
      onClick={(e) => e.stopPropagation()}
    >
      <form
        className="flex w-full flex-col gap-4"
        onSubmit={handleSubmitFile}
      >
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
        <button
          type="submit"
          className="cursor-pointer"
        >
          파일 업로드
        </button>
      </form>
    </div>
  );
}
