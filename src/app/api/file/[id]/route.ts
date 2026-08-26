import { removeFile } from '@/lib/r2';
import { deleteFile } from '@/lib/utils/supabase/queries/server/files';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 삭제 불가
  if (!user) {
    return NextResponse.json(
      { error: '로그인이 필요합니다.' },
      { status: 401 }
    );
  }

  const { id: fileId } = await params;

  if (!fileId) {
    return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 400 });
  }

  const { data: file, error } = await supabase
    .from('files')
    .select('file_id, r2_key, user_id')
    .eq('file_id', fileId)
    .single();

  if (error || !file) {
    return NextResponse.json(
      { error: '파일을 찾을 수 없습니다.' },
      { status: 404 }
    );
  }

  if (file.user_id !== user.id) {
    return NextResponse.json({ error: '권한이 없습니다.' }, { status: 403 });
  }

  // 1. DB에서 파일 row 제거
  try {
    await deleteFile(fileId);
  } catch (error) {
    console.error('❌ DB 파일 삭제 실패', error);
    return NextResponse.json(
      { error: '파일 삭제에 실패했습니다.' },
      { status: 500 }
    );
  }

  // 2. r2에서 파일 최종 제거
  try {
    await removeFile(file.r2_key);
  } catch {
    console.error('⚠️ R2 오브젝트 삭제 실패:', file.r2_key, error);
  }

  return NextResponse.json({ success: true });
}
