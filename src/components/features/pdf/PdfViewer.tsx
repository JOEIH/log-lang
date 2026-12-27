'use client';

import { ChangeEvent, useRef, useState } from 'react';
import { pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import PdfMainView from './PdfMainView';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
  ChevronRight,
  Languages,
  Minus,
  Plus
} from 'lucide-react';
import { useZoomInOut } from '@/hooks/file/useZoomInOut';
import { useTranslationStore } from '@/lib/store/useTranslationStore';
import { TranslatedResult } from '@/types/translate';
import TranslationResult from '../translation/TranslationResult';
import { cn } from '@/lib/utils';
import FileHeader from '../file/FileHeader';
import { usePdfViewerWidth } from '@/hooks/file/usePdfViewerWidth';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/legacy/build/pdf.worker.min.mjs',
  // 'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

export default function PdfViewer({
  fileUrl,
  fileId
}: {
  fileUrl: string;
  fileId: string;
}) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState<string>('1');
  const [pageNumber, setPageNumber] = useState<number>(1);
  const { scale, zoomIn, zoomOut } = useZoomInOut();
  const [panelOpen, setPanelOpen] = useState(false);
  const viewerAreaRef = useRef<HTMLDivElement>(null);
  const containerWidth = usePdfViewerWidth(viewerAreaRef);

  // 번역 결과
  const { targetLang } = useTranslationStore();
  const [result, setResult] = useState<TranslatedResult | null>(null);
  const displayResult = result?.forLang === targetLang ? result : null;
  const handleResult = (payload: TranslatedResult) => {
    setResult(payload);
    setPanelOpen(true);
  };

  // 문서 렌더링 함수
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setPageNumber(1);
    setInputValue('1');
  };

  // 이전 페이지로 이동
  const goPrevPage = () => {
    const prev = pageNumber - 1;
    setPageNumber(prev);
    setInputValue(String(prev));
  };

  // 다음 페이지로 이동
  const goNextPage = () => {
    const next = pageNumber + 1;
    setPageNumber(next);
    setInputValue(String(next));
  };

  // input 값 변경 핸들러 함수
  const handlePageInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
  };

  // 최종 Enter 키를 눌러야 input값을 현재 페이지로 업데이트
  const handleSubmitPageInput = () => {
    const parsedNum = Number(inputValue);

    // 입력한 값이 숫자고, numPages가 존재하며 parsedNum이 허용값 이내일 때만 페이지 업데이트 허용
    if (
      !isNaN(parsedNum) &&
      numPages !== null &&
      parsedNum >= 1 &&
      parsedNum <= numPages
    ) {
      setPageNumber(parsedNum);
    } else {
      alert('유효하지 않은 페이지입니다.');
      // 값이 유효하지 않으면 경고 띄우고 원래 페이지로 되돌리기
      setInputValue(String(pageNumber));
    }
  };

  const pager = (
    <div className="flex flex-1 items-center justify-start gap-1.5 text-sm">
      <Button
        variant="ghost"
        disabled={pageNumber <= 1}
        onClick={goPrevPage}
        className="hover:bg-line cursor-pointer"
      >
        <ChevronLeft />
      </Button>
      <input
        type="number"
        min={1}
        className="text-deep outline-line bg-card focus:outline-accent w-10 justify-end rounded-sm py-1 text-center outline"
        max={numPages || 1}
        value={inputValue}
        onChange={handlePageInput}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSubmitPageInput();
        }}
      />
      <span className="text-muted">/</span>
      <span className="text-muted">{numPages}</span>
      <Button
        variant="ghost"
        disabled={!numPages || pageNumber >= numPages}
        onClick={goNextPage}
        className="hover:bg-line cursor-pointer"
      >
        <ChevronRight />
      </Button>
    </div>
  );

  return (
    <div className="relative flex h-full w-full flex-1 flex-col items-center">
      {/* PDF 렌더링 영역 */}
      <FileHeader fileId={fileId}>
        {/* 데스크톱: 헤더 안 */}
        <div className="hidden md:block">{pager}</div>

        {/* 번역 패널 버튼 */}
        <Button
          variant="ghost"
          onClick={() => setPanelOpen(!panelOpen)}
          aria-label="번역 패널 열고 닫기"
          className={cn(
            'text-ink cursor-pointer rounded-md text-sm',
            panelOpen
              ? 'border-accent bg-accent/10 hover:bg-accent/15'
              : 'hover:bg-line bg-transparent'
          )}
        >
          <Languages />
          <span className="hidden md:inline">번역</span>
        </Button>
      </FileHeader>

      <div
        ref={viewerAreaRef}
        className="flex min-h-0 w-full flex-1 overflow-hidden"
      >
        <div className="relative flex min-h-0 w-full min-w-0 flex-1 flex-col bg-olive-400/90">
          <PdfMainView
            fileUrl={fileUrl}
            fileId={fileId}
            onLoadSuccessFunc={onDocumentLoadSuccess}
            pageNumber={pageNumber}
            containerWidth={containerWidth}
            scale={scale}
            onResult={handleResult}
          />

          {/* 모바일: PDF 아래쪽에 띄움 */}
          <div className="bg-card absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-lg p-1 shadow-[0_0_4px_1px_rgba(0,0,0,0.12)] md:hidden">
            {pager}
          </div>

          <div className="bg-card absolute right-4 bottom-4 z-10 flex flex-col overflow-hidden rounded-lg shadow-[0_0_4px_1px_rgba(0,0,0,0.12)] md:right-9 md:bottom-9">
            <Button
              aria-label="확대"
              variant="ghost"
              className="text-primary hover:bg-surface hover:text-primary h-9.5 w-9.5 cursor-pointer rounded-none focus-visible:ring-inset active:not-aria-[haspopup]:translate-y-0"
              onClick={zoomIn}
            >
              <Plus />
            </Button>

            <div
              aria-hidden="true"
              className="bg-line h-px"
            />

            <Button
              aria-label="축소"
              variant="ghost"
              className="text-primary hover:bg-surface hover:text-primary h-9.5 w-9.5 cursor-pointer rounded-none focus-visible:ring-inset active:not-aria-[haspopup]:translate-y-0"
              onClick={zoomOut}
            >
              <Minus />
            </Button>
          </div>
        </div>

        {panelOpen && (
          <>
            <div
              className="fixed inset-0 z-100 bg-black/40 md:hidden"
              onClick={() => setPanelOpen(false)}
            />
            <TranslationResult
              fileId={fileId}
              result={displayResult}
              onClose={setPanelOpen}
            />
          </>
        )}
      </div>
    </div>
  );
}
