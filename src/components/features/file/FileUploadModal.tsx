'use client';

import { Button } from '@/components/ui/button';
import { CircleAlert, CircleX, File, Plus } from 'lucide-react';
import { useEffect } from 'react';
import Guidelines from './Guidelines';
import { Spinner } from '@/components/ui/spinner';
import { useUploadFile } from '@/hooks/file/useUploadFile';
import CloseButton from '@/components/modal/CloseButton';

export default function FileUploadModal() {
  const {
    handleFileChange,
    handleSubmitFile,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    dragging,
    fileInfo,
    error,
    isPending,
    close
  } = useUploadFile();

  // 모달이 닫힐 때 마지막 url 해제
  useEffect(() => {
    return () => {
      if (fileInfo.url && fileInfo.url.startsWith('blob:')) {
        URL.revokeObjectURL(fileInfo.url);
      }
    };
  }, [fileInfo.url]);

  return (
    <div className="relative flex h-[70vh] max-h-150 w-[40vw] max-w-160 min-w-80 flex-col overflow-hidden rounded-xl bg-white pt-5 shadow-2xl">
      <header className="flex flex-col gap-1 px-5 pb-3">
        <div className="flex items-center justify-between">
          <p className="text-xl">파일 업로드</p>
          <CloseButton ariaLabel="파일 업로드 모달 닫기" />
        </div>
        <p className="text-muted w-full text-sm">
          번역하고 싶은 PDF 파일을 업로드해보세요.
        </p>
        <p className="flex w-full items-start gap-1 text-sm font-semibold text-red-500">
          <div className="pt-1">
            <CircleAlert size={13} />
          </div>
          이름, 연락처, 주민등록번호 등 개인정보가 담긴 파일은 업로드하지
          마세요.
        </p>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto px-6 pb-6">
        {/* 업로드 유의사항 */}
        <Guidelines />

        {/* 업로드 폼 */}
        <form
          className="flex w-full flex-1 flex-col items-center justify-center gap-2"
          onSubmit={handleSubmitFile}
          id="submit-file"
        >
          <div
            className="flex w-full flex-1 flex-col gap-1"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onDragEnter={handleDragEnter}
          >
            <label
              className={`bg-surface border-line hover:border-accent hover:bg-accent/10 flex w-full flex-1 cursor-pointer flex-col items-center justify-center gap-2.5 rounded-lg border-[1.5px] border-dashed px-8 py-9 text-sm ${fileInfo.file ? 'text-deep' : 'hover:text-accent text-muted'} ${dragging ? 'border-accent text-accent bg-accent/10' : ''}`}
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
                  <File size={32} />
                  {fileInfo.name}
                </>
              ) : (
                <>
                  <Plus size={32} />
                  <span className="text-ink">
                    파일을 끌어다 놓거나 클릭해서 선택
                  </span>
                  <div className="text-muted text-xs">
                    PDF &middot; 최대 10MB
                  </div>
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
        </form>
      </div>

      {/* footer */}
      <div className="bg-surface border-t-line flex justify-end gap-2.5 border px-6 py-4">
        <Button
          variant="outline"
          className="border-line bg-card text-deep hover:text-deep cursor-pointer rounded-lg border px-5 py-5.5 text-sm hover:bg-black/1"
          disabled={isPending}
          onClick={close}
        >
          취소
        </Button>
        {/* 업로드 버튼 */}
        <button
          type="submit"
          form="submit-file"
          className={`flex min-w-28 cursor-pointer items-center justify-center gap-1 rounded-lg px-4 py-3 text-sm font-bold ${fileInfo.file ? 'bg-deep text-background hover:bg-deep/80' : 'bg-muted/50 text-muted'}`}
          disabled={isPending || !fileInfo.file}
        >
          {isPending ? (
            <>
              <Spinner />
              <span>업로드중...</span>
            </>
          ) : (
            '업로드하기'
          )}
        </button>
      </div>
    </div>
  );
}
