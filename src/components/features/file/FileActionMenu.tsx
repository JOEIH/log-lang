import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useDeleteFile } from '@/hooks/file/useDeleteFile';
import { useModalStore } from '@/lib/store/useModalStore';
import { Ellipsis, Info, Paperclip, Trash2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

interface FileActionMenuProps {
  fileId: string;
  fileName: string;
  buttonVariant?: 'default' | 'outline' | 'ghost' | 'hover';
  btnCustom?: string;
  btnSize?: 'default' | 'xs' | 'sm' | 'lg' | 'icon';
}

export default function FileActionMenu({
  fileId,
  fileName,
  buttonVariant = 'outline',
  btnCustom,
  btnSize = 'default'
}: FileActionMenuProps) {
  const { open } = useModalStore();
  const { mutateAsync: deleteFile } = useDeleteFile();
  const pathname = usePathname();
  const router = useRouter();

  const handleDelete = async () => {
    const isDetailPage =
      pathname.startsWith('/documents/') && pathname !== '/documents';

    await deleteFile(fileId, {
      onSuccess: () => {
        if (isDetailPage) {
          router.replace('/documents');
        }
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={buttonVariant}
            className={`cursor-pointer ${btnCustom}`}
            size={btnSize}
          >
            <Ellipsis />
          </Button>
        }
      />
      <DropdownMenuContent>
        <DropdownMenuItem
          onClick={() => open({ type: 'file-info', props: { fileId: fileId } })}
        >
          <Info color="var(--color-deep)" />
          파일 정보
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => {
            open({
              type: 'confirm',
              props: {
                icon: (
                  <div className="bg-warn/10 text-warn flex items-center justify-center rounded-xl p-4">
                    <Trash2 size={20} />
                  </div>
                ),
                title: '파일 삭제',
                description:
                  '이 파일을 정말 삭제하시겠어요?\n삭제 후에는 되돌릴 수 없습니다.',
                content: (
                  <div className="flex w-full flex-col gap-2.5">
                    <div className="border-line bg-surface flex w-full items-center gap-2 rounded-lg border px-3.5 py-3">
                      <div className="bg-card border-line text-muted flex items-center justify-center rounded-lg border p-2">
                        <Paperclip size={16} />
                      </div>
                      <p className="w-full truncate font-medium">{fileName}</p>
                    </div>

                    <div className="border-warn/20 bg-warn/8 flex flex-col gap-1 rounded-lg border px-3.5 py-3">
                      <p className="text-warn text-sm font-semibold">
                        삭제되는 항목
                      </p>
                      <ul className="marker:text-warn list-disc pl-5 text-sm">
                        <li>PDF 파일</li>
                        <li>PDF 파일 내 하이라이트</li>
                      </ul>
                    </div>

                    <div className="border-line bg-surface flex flex-col gap-1 rounded-lg border px-3.5 py-3">
                      <p className="text-deep text-sm font-semibold">
                        유지되는 항목
                      </p>
                      <ul className="marker:text-accent list-disc pl-5 text-sm">
                        <li>단어장에 저장한 모든 단어</li>
                        <li>연결된 노트 및 노트에 저장한 단어</li>
                      </ul>
                    </div>
                  </div>
                ),
                confirmButtonText: '삭제',
                confirmButtonPendingText: '삭제중...',
                confirmButtonVariant: 'destructive',
                onConfirmAction: handleDelete,
                isCancel: true
              }
            });
          }}
        >
          <Trash2 color="var(--color-deep)" />
          파일 삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
