import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useDeleteNote } from '@/hooks/note/useDeleteNote';
import { useModalStore } from '@/lib/store/useModalStore';
import { Ellipsis, Trash2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

interface NoteActionMenuProps {
  noteId: string;
  noteName: string;
  buttonVariant?: 'default' | 'outline' | 'ghost' | 'hover';
  btnCustom?: string;
  btnSize?: 'default' | 'xs' | 'sm' | 'lg' | 'icon';
}

export default function NoteActionMenu({
  noteId,
  noteName,
  buttonVariant = 'default',
  btnCustom,
  btnSize = 'default'
}: NoteActionMenuProps) {
  const { open } = useModalStore();
  const { mutateAsync: deleteNote } = useDeleteNote();
  const pathname = usePathname();
  const router = useRouter();

  const handleDelete = async () => {
    const isDetailPage =
      pathname.startsWith('/notes/') && pathname !== '/notes';

    await deleteNote(noteId, {
      onSuccess: () => {
        if (isDetailPage) {
          router.replace('/notes');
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
                onConfirmAction: handleDelete,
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
