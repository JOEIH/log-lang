const guidelines = [
  { number: 1, content: '10MB 이하의 파일만 업로드할 수 있어요.' },
  { number: 2, content: 'PDF 형식의 파일만 업로드할 수 있어요.' },
  {
    number: 3,
    content:
      'PDF 파일의 해상도가 낮거나, 단색 배경이 아닌 경우 인식률이 떨어질 수 있어요.'
  },
  {
    number: 4,
    content: '업로드한 파일은 90일 동안 보관돼요.'
  }
];

export default function Guidelines() {
  return (
    <div className="bg-surface flex flex-col gap-1.75 rounded-lg px-3.5 py-3.75 text-sm">
      {guidelines.map((item) => (
        <div
          key={item.number}
          className="flex items-start gap-2"
        >
          <div className="text-accent pt-0.5 font-mono text-xs">
            {String(item.number).padStart(2, '0')}
          </div>
          <span className="text-ink">{item.content}</span>
        </div>
      ))}
    </div>
  );
}
