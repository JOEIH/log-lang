export default async function PdfFile({
  params
}: {
  params: Promise<{ fileId: string }>;
}) {
  const { fileId } = await params;
  return <div>{fileId} 파일</div>;
}
