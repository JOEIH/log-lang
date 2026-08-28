import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';

export default function FileHeader({ fileId }: { fileId: string }) {
  const { data: file } = useGetFileDetail(fileId);

  return (
    <header className="flex h-16 flex-none items-center bg-white px-4">
      <p>{file.fileName}</p>
    </header>
  );
}
