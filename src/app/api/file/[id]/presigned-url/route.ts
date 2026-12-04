import { getGetPresignedUrl } from '@/lib/r2';
import { isFileExpired } from '@/lib/utils/date';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 파일 조회 불가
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

  // fileId로 r2Key를 서버에서 직접 조회
  const { data, error } = await supabase
    .from('files')
    .select('r2_key, expires_at')
    .eq('file_id', fileId)
    .eq('user_id', user.id)
    .single();

  if (error || !data) {
    return Response.json(
      { error: '파일을 찾을 수 없습니다.' },
      { status: 404 }
    );
  }

  if (isFileExpired(data.expires_at)) {
    return Response.json({ error: '만료된 파일입니다.' }, { status: 410 });
  }

  try {
    const url = await getGetPresignedUrl(data.r2_key);
    return NextResponse.json({ presignedUrl: url });
  } catch (error) {
    console.error('❌ presigned URL 발급 실패:', error);
    return NextResponse.json(
      { error: '파일 조회에 실패했습니다.' },
      { status: 500 }
    );
  }
}
