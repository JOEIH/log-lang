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
    <div className="relative flex h-full w-full flex-1 flex-col items-center gap-3 p-4">
      {/* PDF Viewer 상단 고정 컨트롤 바 */}
      <nav className="z-10 flex w-full flex-none items-center py-2">
        <div className="flex flex-1 items-center gap-2">
          <Button
            variant="outline"
            disabled={pageNumber <= 1}
            onClick={goPrevPage}
          >
            <ArrowLeft />
          </Button>
          <span>
            {inputValue} / {numPages}
          </span>
          <Button
            variant="outline"
            disabled={!numPages || pageNumber >= numPages}
            onClick={goNextPage}
          >
            <ArrowRight />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            className="focus:text-primary justify-end text-gray-400"
            max={numPages || 1}
            value={inputValue}
            onChange={handlePageInput}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSubmitPageInput();
            }}
          />{' '}
          <span className="text-sm text-gray-400">페이지로 이동</span>
        </div>
      </nav>

      {/* PDF 렌더링 영역 */}
      <div className="relative flex min-h-0 w-full flex-1 flex-col overflow-auto bg-black/20">
        <div className="m-auto">
          <PdfMainView
            fileUrl={fileUrl}
            fileId={fileId}
            onLoadSuccessFunc={onDocumentLoadSuccess}
            pageNumber={pageNumber}
            scale={scale}
          />
        </div>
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
