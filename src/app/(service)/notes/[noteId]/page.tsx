export default async function Note({
  params
}: {
  params: Promise<{ noteId: string }>;
}) {
  const { noteId } = await params;
  return <div>{noteId} 노트</div>;
}
