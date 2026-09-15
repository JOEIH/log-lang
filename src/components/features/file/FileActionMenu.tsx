import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useDeleteFile } from '@/hooks/file/useDeleteFile';
import { useModalStore } from '@/lib/store/useModalStore';
import { Ellipsis, Trash2 } from 'lucide-react';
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
          파일 정보
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => {
            open({
              type: 'confirm',
              props: {
                icon: <Trash2 />,
                title: '파일 삭제',
                description: `'${fileName}'\n 파일을 정말 삭제하시겠어요?`,
                confirmButtonText: '삭제',
                confirmButtonPendingText: '삭제중...',
                onConfirmAction: handleDelete,
                isCancel: true
              }
            });
          }}
        >
          파일 삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
