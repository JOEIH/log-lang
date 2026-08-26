import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useDeleteNote } from '@/hooks/note/useDeleteNote';
import { useModalStore } from '@/lib/store/useModalStore';
import { Ellipsis, Trash2 } from 'lucide-react';

interface NoteActionMenuProps {
  noteId: string;
  noteName: string;
}

export default function NoteActionMenu({
  noteId,
  noteName
}: NoteActionMenuProps) {
  const { open } = useModalStore();
  const { mutateAsync: deleteNote } = useDeleteNote();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover: hover:bg-surface-strong flex cursor-pointer items-center rounded-full">
        <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            open({
              type: 'confirm',
              props: {
                icon: <Trash2 />,
                description: `'${noteName}'\n 노트를 정말 삭제하시겠어요?`,
                confirmButtonText: '삭제',
                confirmButtonPendingText: '삭제중...',
                onConfirmAction: async () => {
                  await deleteNote(noteId);
                },
                isCancel: true
              }
            });
          }}
        >
          노트 삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
