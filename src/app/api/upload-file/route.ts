import { S3 } from '@/lib/r2';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 presigned Url 발급 불가
  if (!user) {
    return new Response(JSON.stringify({ error: '로그인이 필요합니다.' }), {
      status: 401
    });
  }

  const { fileName, fileSize, fileType } = await request.json();

  if (
    !fileName ||
    !fileName.trim() ||
    typeof fileSize !== 'number' ||
    !fileType
  ) {
    return new Response(JSON.stringify({ error: '잘못된 요청입니다' }), {
      status: 400
    });
  }

  if (fileSize > 10 * 1024 * 1024) {
    return new Response(
      JSON.stringify({ error: '최대 10MB 크기의 파일만 업로드 가능합니다.' }),
      { status: 400 }
    );
  }

  if (fileType !== 'application/pdf') {
    return new Response(
      JSON.stringify({ error: '.pdf 유형의 파일만 업로드 가능합니다.' }),
      { status: 400 }
    );
  }

  try {
    const newfileName = `${crypto.randomUUID()}-${Date.now()}-${fileName}`;
    const filePath = `pdf-files/${newfileName}`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME as string,
      Key: filePath,
      ContentType: fileType
    });

    const presignedUrl = await getSignedUrl(S3, command, { expiresIn: 60 });

    return new Response(
      JSON.stringify({ presignedUrl: presignedUrl, key: filePath }),
      {
        status: 200
      }
    );
  } catch (error) {
    console.error('Error uploading file to Storage', error);
    return new Response(
      JSON.stringify({ error: 'Failed to upload file. Please try again.' }),
      { status: 500 }
    );
  }
}
