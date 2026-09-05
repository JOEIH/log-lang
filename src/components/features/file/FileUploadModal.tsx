'use client';

import { SpinnerCustom } from '@/components/common/SpinnerCustom';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { useFileUpload } from '@/hooks/useFileUpload';
import { MAX_SIZE } from '@/lib/constants/file';
import { useModalStore } from '@/lib/store/useModalStore';
import { CircleX, File, Plus, X } from 'lucide-react';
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
    name: '',
    url: '',
    file: undefined
  });
  const [error, setError] = useState<string | null>(null);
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
      setError('PDF 형식의 파일만 업로드 가능합니다.');
    }
  };

  // 파일 전송(업로드)
  const handleSubmitFile = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!fileInfo.file) return setError('업로드한 파일을 확인해주세요.');
    if (fileInfo.file.size >= MAX_SIZE)
      return setError('10MB 이상의 파일은 업로드할 수 없습니다.');

    try {
      const fileId = await fileUploadMutation(fileInfo.file);
      if (fileId) {
        close(); // 현재 파일 업로드 모달 닫기
        toast.add({
          type: 'success',
          description: '파일 업로드 성공!'
        });
        router.push(`/documents/${fileId}`);
      }
    } catch (error) {
      console.error('❌ 파일 업로드 실패', error);
      toast.add({
        type: 'error',
        description: '파일 업로드에 실패했습니다.',
        priority: 'high'
      });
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
    <div className="relative flex h-[48vh] max-h-110 w-[40vw] max-w-160 flex-col gap-2 rounded-sm bg-white p-5">
      <header className="flex items-center justify-between">
        <p className="text-lg font-semibold">파일 업로드</p>
        <X
          size={28}
          onClick={close}
          className="text-secondary hover:bg-surface-strong hover:text-primary cursor-pointer rounded-full"
        />
      </header>

      {/* 업로드 유의사항 */}
      <ul className="text-secondary list-disc px-5 text-sm">
        <li>10MB 이하의 파일만 업로드 가능합니다.</li>
        <li>PDF 형식의 파일만 업로드 가능합니다.</li>
        <li>
          PDF 파일의 해상도가 낮거나, 단색 배경이 아닌 경우 번역이 어려울 수
          있습니다.
        </li>
      </ul>

      {/* 업로드 폼 */}
      <form
        className="flex w-full flex-1 flex-col items-center justify-center gap-2"
        onSubmit={handleSubmitFile}
      >
        <div className="flex w-full flex-1 flex-col gap-1">
          <label
            className={`bg-surface flex w-full flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-transparent text-sm ${fileInfo.file ? 'text-secondary' : 'hover:text-secondary text-gray-400'}`}
          >
            {/* {fileInfo.url && <div>{fileInfo.name} 미리보기 첫표지</div>} */}
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".pdf"
              onChange={handleFileChange}
            />
            {fileInfo.file ? (
              <>
                <File
                  size={60}
                  strokeWidth={1}
                />
                {fileInfo.name}
              </>
            ) : (
              <>
                <Plus
                  size={60}
                  strokeWidth={1}
                />
                <span>파일 선택</span>
              </>
            )}
          </label>
        </div>
        {error && (
          <div className="bg-destructive/8 text-destructive flex w-full items-center gap-1 rounded-sm px-3 py-2 text-right text-sm">
            <CircleX size={14} />
            <span>{error}</span>
          </div>
        )}

        {/* 업로드 버튼 */}
        <Button
          type="submit"
          className="w-full cursor-pointer rounded-sm px-3 py-6 text-base"
          disabled={isPending}
        >
          {isPending ? <SpinnerCustom /> : '업로드하기'}
        </Button>
      </form>
    </div>
  );
}
