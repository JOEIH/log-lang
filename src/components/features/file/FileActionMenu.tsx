import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useDeleteFile } from '@/hooks/file/useDeleteFile';
import { useModalStore } from '@/lib/store/useModalStore';
import { Ellipsis, Trash2 } from 'lucide-react';

interface FileActionMenuProps {
  fileId: string;
  fileName: string;
}

export default function FileActionMenu({
  fileId,
  fileName
}: FileActionMenuProps) {
  const { open } = useModalStore();
  const { mutateAsync: deleteFile } = useDeleteFile();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover: hover:bg-surface-strong flex cursor-pointer items-center rounded-full">
        <Ellipsis />
      </DropdownMenuTrigger>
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
                onConfirmAction: () => deleteFile(fileId),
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
