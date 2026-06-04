import { S3 } from '@/lib/r2';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 presigned Url 발급 불가
  if (!user) {
    return NextResponse.json(
      { error: '로그인이 필요합니다.' },
      { status: 401 }
    );
  }

  // JSON 파싱 방어 로직
  let body;
  try {
    body = await request.json();
  } catch (error: unknown) {
    console.error('🚨 JSON 파싱 에러:', error);
    return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 400 });
  }
  const { fileName, fileSize, fileType } = body;

  if (
    typeof fileName !== 'string' ||
    !fileName.trim() ||
    typeof fileSize !== 'number' ||
    typeof fileType !== 'string' ||
    !fileType.trim()
  ) {
    return NextResponse.json({ error: '잘못된 요청입니다' }, { status: 400 });
  }

  if (fileSize > 10 * 1024 * 1024) {
    return NextResponse.json(
      { error: '최대 10MB 크기의 파일만 업로드 가능합니다.' },
      { status: 400 }
    );
  }

  if (fileType !== 'application/pdf') {
    return NextResponse.json(
      { error: '.pdf 유형의 파일만 업로드 가능합니다.' },
      { status: 400 }
    );
  }

  try {
    const safeFileName = fileName.replaceAll(/[\/\\ ]/g, '_');
    const newfileName = `${crypto.randomUUID()}-${Date.now()}-${safeFileName}`;
    const filePath = `pdf-files/${newfileName}`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME as string,
      Key: filePath,
      ContentType: fileType
    });

    const presignedUrl = await getSignedUrl(S3, command, { expiresIn: 60 });

    return NextResponse.json(
      { presignedUrl: presignedUrl, key: filePath },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error uploading file to Storage', error);
    return NextResponse.json(
      { error: 'Failed to upload file. Please try again.' },
      { status: 500 }
    );
  }
}
