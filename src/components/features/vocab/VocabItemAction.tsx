import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useConfirmDeleteVocab } from '@/hooks/vocab/useConfirmDeleteVocab';
import { Copy, Ellipsis, Languages, Trash2 } from 'lucide-react';

interface VocabItemActionProps {
  id: string;
  sourceText: string;
  translatedText: string;
}

export default function VocabItemAction({
  id,
  sourceText,
  translatedText
}: VocabItemActionProps) {
  const { handleDeleteClick } = useConfirmDeleteVocab(
    <div className="bg-warn/10 text-warn flex items-center justify-center rounded-xl p-4">
      <Trash2 size={20} />
    </div>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="단어 메뉴"
            title="더보기"
            className="text-muted hover:bg-surface hover:text-deep data-popup-open:bg-surface data-popup-open:text-deep flex size-9 cursor-pointer items-center justify-center rounded-[9px] transition-colors"
          >
            <Ellipsis size={16} />
          </button>
        }
      />
      <DropdownMenuContent
        align="end"
        sideOffset={4}
        className="flex min-w-47 flex-col rounded-[11px] p-1.25 shadow-[0_14px_34px_-12px_rgba(0,0,0,.28)]"
      >
        <DropdownMenuItem
          onClick={() => navigator.clipboard.writeText(sourceText)}
          className="gap-2.5"
        >
          <Copy
            size={14}
            color="var(--color-deep)"
          />
          원문 복사
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => navigator.clipboard.writeText(translatedText)}
          className="gap-2.5"
        >
          <Languages
            size={14}
            color="var(--color-deep)"
          />
          번역 복사
        </DropdownMenuItem>

        <DropdownMenuSeparator className="mx-1.5 my-1 h-px bg-[#E6E4D8]" />

        <DropdownMenuItem
          onClick={() => handleDeleteClick(id)}
          className="text-warn hover:bg-warn/8 focus:bg-warn/8 data-highlighted:bg-warn/8 data-highlighted:text-warn flex h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 font-medium whitespace-nowrap"
        >
          <Trash2
            size={14}
            strokeWidth={1.8}
            color="#b4553c"
          />
          단어장에서 삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
