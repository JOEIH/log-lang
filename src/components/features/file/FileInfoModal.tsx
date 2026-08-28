import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { useModalStore } from '@/lib/store/useModalStore';
import { calculateDDay, formatDate } from '@/lib/utils/date';
import { X } from 'lucide-react';

export default function FileInfoModal({ fileId }: { fileId: string }) {
  const { data: file } = useGetFileDetail(fileId);
  const { close } = useModalStore();

  return (
    <div className="relative z-100 flex h-[48vh] max-h-110 w-[30vw] max-w-160 flex-col gap-2 rounded-sm bg-white p-5">
      <X
        size={28}
        onClick={close}
        className="text-secondary hover:bg-surface-strong hover:text-primary absolute top-5 right-5 cursor-pointer rounded-full"
      />

      {/* 파일 제목 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-400">파일 이름</label>
        <p className="text-primary text-xl">{file.fileName}</p>
      </div>

      {/* 업로드 날짜 및 유효기간 */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-400">생성일</label>
        <p>{formatDate(file.createdAt)}</p>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-400">유효기간</label>
        <p>{file.expiresAt ? calculateDDay(file.expiresAt) : '만료됨'}</p>
        {file.expiresAt && (
          <p>
            {formatDate(file.createdAt)} ~ {formatDate(file.expiresAt)}
          </p>
        )}
      </div>
    </div>
  );
}
