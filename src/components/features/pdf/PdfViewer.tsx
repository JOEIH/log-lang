'use client';

import { ChangeEvent, useState } from 'react';
import { pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import PdfMainView from './PdfMainView';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Minus, Plus } from 'lucide-react';
import { useZoomInOut } from '@/hooks/file/useZoomInOut';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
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

  return (
    <div className="relative flex h-full w-full flex-1 flex-col items-center">
      {/* PDF Viewer 상단 고정 컨트롤 바 */}
      <nav className="border-line z-10 flex w-full flex-none items-center border-b py-3 pr-4 pl-2.5">
        <div className="flex flex-1 items-center gap-2 text-sm">
          <Button
            variant="ghost"
            disabled={pageNumber <= 1}
            onClick={goPrevPage}
            className="cursor-pointer"
          >
            <ArrowLeft />
          </Button>
          <span className="font-mono">
            {inputValue} / {numPages}
          </span>
          <Button
            variant="ghost"
            disabled={!numPages || pageNumber >= numPages}
            onClick={goNextPage}
            className="cursor-pointer"
          >
            <ArrowRight />
          </Button>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <span className="text-muted">페이지 이동</span>
          <input
            type="number"
            min={1}
            className="text-deep outline-line bg-card focus:outline-accent w-14 justify-end rounded-md py-1 text-center font-mono outline"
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
            aria-label="페이지 이동 버튼"
            variant="outline"
            onClick={() => handleSubmitPageInput()}
            className="text-deep cursor-pointer rounded-md"
          >
            이동
          </Button>
        </div>
      </nav>

      {/* PDF 렌더링 영역 */}
      <div className="relative flex min-h-0 w-full flex-1 flex-col bg-[#22251C]/80">
        <PdfMainView
          fileUrl={fileUrl}
          fileId={fileId}
          onLoadSuccessFunc={onDocumentLoadSuccess}
          pageNumber={pageNumber}
          scale={scale}
        />
      </div>
      <div className="absolute right-9 bottom-9 z-10 flex flex-col gap-2">
        <Button
          aria-label="확대"
          variant="outline"
          className="cursor-pointer rounded-none"
          onClick={zoomIn}
        >
          <Plus />
        </Button>
        <Button
          aria-label="축소"
          variant="outline"
          className="cursor-pointer rounded-none"
          onClick={zoomOut}
        >
          <Minus />
        </Button>
      </div>
    </div>
  );
}
