import FileListView from '@/components/features/file/FileListView';
import { getAllFiles } from '@/lib/utils/supabase/queries/server/files';

export default async function DocumentsPage() {
  const files = await getAllFiles();
  return <FileListView data={files} />;
}
