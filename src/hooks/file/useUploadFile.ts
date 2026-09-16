import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import { useFileUpload } from '../useFileUpload';
import { MAX_SIZE } from '@/lib/constants/file';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';
import { useModalStore } from '@/lib/store/useModalStore';

export const useUploadFile = () => {
  const router = useRouter();
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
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
  const { close } = useModalStore();

  // 드래그 진입
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  };

  const checkValidFile = (file: File | undefined) => {
    if (file && file.type === 'application/pdf') {
      // 파일 교체 시 이전에 선택된 파일 해제
      if (fileInfo.url) URL.revokeObjectURL(fileInfo.url);

      const url = URL.createObjectURL(file);
      setFileInfo({ name: file.name, url: url, file: file });
    } else {
      setError('PDF 형식의 파일만 업로드 가능합니다.');
    }
  };

  // 드래그 업로드 시
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    setError(null);

    const file = e.dataTransfer.files?.[0];
    checkValidFile(file);

    if (inputRef.current) {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      inputRef.current.files = dataTransfer.files;
    }
  };

  // 일반 input으로 업로드 시
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    checkValidFile(file);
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

  return {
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
    inputRef,
    close
  };
};
