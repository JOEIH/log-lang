'use client';

import { useFileUpload } from '@/hooks/useFileUpload';
import { useModalStore } from '@/lib/store/useModalStore';
import { useRouter } from 'next/navigation';
import { ChangeEvent, useEffect, useState } from 'react';

export default function FileUploadModal() {
  const router = useRouter();
  const { close } = useModalStore();
  const [fileInfo, setFileInfo] = useState<{
    name: string;
    url: string | null;
    file?: File;
  }>({
    name: '파일을 선택해주세요',
    url: '',
    file: undefined
  });

  const { mutateAsync: fileUploadMutation, isPending } = useFileUpload();

  // 선택한 파일명, 첫 표지 미리보기
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file && file.type === 'application/pdf') {
      // 파일 교체 시 이전에 선택된 파일 해제
      if (fileInfo.url) URL.revokeObjectURL(fileInfo.url);

      const url = URL.createObjectURL(file);
      setFileInfo({ name: file.name, url: url, file: file });
    } else {
      alert('pdf 파일만 업로드 가능');
    }
  };

  // 파일 전송(업로드)
  const handleSubmitFile = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fileInfo.file) return alert('업로드한 파일을 확인해주세요');

    try {
      const fileId = await fileUploadMutation(fileInfo.file);
      if (fileId) {
        close(); // 현재 파일 업로드 모달 닫기
        router.push(`/documents/pdf/${fileId}`);
      }
    } catch (error) {
      console.error('파일 업로드 실패', error);
    }
  };

  // 모달이 닫힐 때 마지막 url 해제
  useEffect(() => {
    return () => {
      if (fileInfo.url && fileInfo.url.startsWith('blob:')) {
        URL.revokeObjectURL(fileInfo.url);
      }
    };
  }, [fileInfo.url]);

  return (
    <div
      className="relative flex min-h-52 min-w-64 bg-white p-5"
      onClick={(e) => e.stopPropagation()}
    >
      <form
        className="flex w-full flex-col gap-4"
        onSubmit={handleSubmitFile}
      >
        <label className="flex-1 cursor-pointer bg-gray-200">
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
          {isPending ? '업로드 중...' : '파일 업로드'}
        </button>
      </form>
    </div>
  );
}
