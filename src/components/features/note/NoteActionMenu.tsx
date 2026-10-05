import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useDeleteNote } from '@/hooks/note/useDeleteNote';
import { useModalStore } from '@/lib/store/useModalStore';
import { Ellipsis, NotebookPen, Trash2 } from 'lucide-react';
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
                icon: (
                  <div className="bg-warn/10 text-warn flex items-center justify-center rounded-xl p-4">
                    <Trash2 size={20} />
                  </div>
                ),
                title: '노트 삭제',
                description:
                  '이 노트를 정말 삭제하시겠어요?\n삭제 후에는 되돌릴 수 없습니다.',
                content: (
                  <div className="flex w-full flex-col gap-2.5">
                    <div className="border-line bg-surface flex w-full items-center gap-2 rounded-lg border px-3.5 py-3">
                      <div className="bg-card border-line text-muted flex items-center justify-center rounded-lg border p-2">
                        <NotebookPen size={16} />
                      </div>
                      <p className="w-full truncate font-medium">{noteName}</p>
                    </div>

                    <div className="border-warn/20 bg-warn/8 flex flex-col gap-1 rounded-lg border px-3.5 py-3">
                      <p className="text-warn text-sm font-semibold">
                        삭제되는 항목
                      </p>
                      <ul className="marker:text-warn list-disc pl-5 text-sm">
                        <li>파일과의 연결</li>
                      </ul>
                    </div>

                    <div className="border-line bg-surface flex flex-col gap-1 rounded-lg border px-3.5 py-3">
                      <p className="text-deep text-sm font-semibold">
                        유지되는 항목
                      </p>
                      <ul className="marker:text-accent list-disc pl-5 text-sm">
                        <li>단어장에 저장한 단어와 문장</li>
                        <li>파일</li>
                      </ul>
                    </div>
                  </div>
                ),
                confirmButtonText: '삭제',
                confirmButtonPendingText: '삭제중...',
                onConfirmAction: handleDelete,
                isCancel: true
              }
            });
          }}
        >
          <Trash2 color="var(--color-deep)" />
          노트 삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
