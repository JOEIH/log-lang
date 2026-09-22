import { Document, Page } from 'react-pdf';
import TranslationPopOver from '../translation/TranslationPopOver';
import { useTextSelection } from '@/hooks/useTextSelection';
import { useGetHighlight } from '@/hooks/file/useGetHighlight';
import PageHighlight from '../file/PageHighlight';
import { useEffect, useMemo, useRef } from 'react';
import { Highlight } from '@/types/word';
import { useGetPdfViewSize } from '@/hooks/file/useGetPdfViewSize';
import {
  autoUpdate,
  flip,
  FloatingTree,
  offset,
  shift,
  size,
  useDismiss,
  useFloating,
  useFloatingNodeId,
  useInteractions
} from '@floating-ui/react';
import SelectedTextDrag from '../file/SelectedTextDrag';
import { TranslatedResult } from '@/types/translate';

interface PdfMainViewProps {
  fileUrl: string;
  fileId: string;
  onLoadSuccessFunc: ({ numPages }: { numPages: number }) => void;
  pageNumber: number;
  scale: number;
  result: TranslatedResult | null;
  onResult: (payload: TranslatedResult) => void;
}

export default function PdfMainView({
  fileUrl,
  fileId,
  onLoadSuccessFunc,
  pageNumber,
  scale,
  result,
  onResult
}: PdfMainViewProps) {
  const { data: highlight } = useGetHighlight(fileId);
  const { size: pdfSize, pageRef: pdfSizeRef, setSize } = useGetPdfViewSize();
  const {
    selectedRangeRef,
    selectedText,
    selectedRect,
    handleMouseDown,
    handleMouseUp,
    isOpenPopOver,
    closePopOver,
    wordPosition
  } = useTextSelection({ pdfSizeRef, pageNumber });
  const scrollRef = useRef<HTMLDivElement>(null);

  const nodeId = useFloatingNodeId();
  const { refs, floatingStyles, context, update } = useFloating({
    nodeId,
    open: isOpenPopOver,
    strategy: 'fixed',
    onOpenChange: (open) => {
      if (!open) closePopOver();
    },
    placement: 'bottom',
    middleware: [
      offset(4),
      flip({ fallbackPlacements: ['top'] }),
      shift({ padding: 8 }),
      size({
        apply({ availableHeight, elements }) {
          Object.assign(elements.floating.style, {
            maxHeight: `${Math.max(availableHeight - 16, 300)}px`
          });
        },
        padding: 8
      })
    ],
    whileElementsMounted: autoUpdate
  });

  const dismiss = useDismiss(context, {
    outsidePress: (e) => {
      const target = e.target as HTMLElement;
      return !target.closest('[data-lang-list]');
    }
  });
  const { getFloatingProps } = useInteractions([dismiss]);

  useEffect(() => {
    if (!selectedRect || selectedRect.length === 0 || !pdfSizeRef.current)
      return;

    refs.setPositionReference({
      getBoundingClientRect: () => {
        const currRects = Array.from(
          selectedRangeRef.current?.getClientRects() ?? []
        ).filter((r) => r.width > 0 && r.height > 0);

        if (currRects.length === 0) return new DOMRect();

        const rectsBox = {
          left: Math.min(...currRects.map((r) => r.left)),
          right: Math.max(...currRects.map((r) => r.right)),
          top: Math.min(...currRects.map((r) => r.top)),
          bottom: Math.max(...currRects.map((r) => r.bottom))
        };
        return {
          ...rectsBox,
          x: rectsBox.left,
          y: rectsBox.top,
          width: rectsBox.right - rectsBox.left,
          height: rectsBox.bottom - rectsBox.top
        };
      },
      contextElement: pdfSizeRef.current
    });

    update();
  }, [selectedRect, refs, update, pdfSizeRef, selectedRangeRef]);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement || !isOpenPopOver) return;

    const prevOverflow = scrollElement.style.overflow;
    scrollElement.style.overflow = 'hidden';
    return () => {
      scrollElement.style.overflow = prevOverflow;
    };
  }, [isOpenPopOver, scrollRef]);

  const onPageRenderSuccess = () => {
    if (pdfSizeRef.current) {
      const rect = pdfSizeRef.current.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height });
    }
  };

  const highlightByPage = useMemo(() => {
    if (!highlight) return new Map<number, Highlight[]>();
    return highlight.reduce((map, item) => {
      const page = item.position.page;
      if (!map.has(page)) map.set(page, []);
      map.get(page)!.push(item);
      return map;
    }, new Map<number, Highlight[]>());
  }, [highlight]);

  return (
    <FloatingTree>
      <div
        ref={scrollRef}
        onMouseUp={handleMouseUp}
        onMouseDown={handleMouseDown}
        className="items-center-s flex h-full w-full flex-col justify-center-safe overflow-auto overscroll-contain"
      >
        <div className="m-auto w-fit flex-none">
          <Document
            file={fileUrl}
            onLoadSuccess={onLoadSuccessFunc}
          >
            <div
              ref={pdfSizeRef}
              style={{ position: 'relative' }}
            >
              <Page
                scale={scale}
                width={800}
                pageNumber={pageNumber}
                renderTextLayer={true}
                renderAnnotationLayer={false}
                onRenderSuccess={onPageRenderSuccess}
                className="shadow-[0_8px_28px_rgba(0,0,0,0.09)]"
              />
              {pdfSize.width > 0 && (
                <>
                  <PageHighlight
                    highlights={highlightByPage.get(pageNumber) ?? []}
                    pageWidth={pdfSize.width}
                    pageHeight={pdfSize.height}
                  />

                  {selectedText && selectedRect && wordPosition && (
                    <SelectedTextDrag
                      position={wordPosition.rects ?? []}
                      pageWidth={pdfSize.width}
                      pageHeight={pdfSize.height}
                    />
                  )}
                </>
              )}

              {isOpenPopOver && (
                <TranslationPopOver
                  key={selectedText}
                  nodeId={nodeId}
                  fileId={fileId}
                  selectedText={selectedText}
                  wordPosition={wordPosition}
                  onClose={closePopOver}
                  floatingRef={refs.setFloating}
                  floatingStyles={floatingStyles}
                  getFloatingProps={getFloatingProps}
                  result={result}
                  onResult={onResult}
                />
              )}
            </div>
          </Document>
        </div>
      </div>
    </FloatingTree>
  );
}
