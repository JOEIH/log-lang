import { S3 } from '@/lib/r2';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get('file') as File | null;

  if (!file) {
    return new Response(
      JSON.stringify({ error: 'No file uploaded', status: 400 })
    );
  }

  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    return new Response(
      JSON.stringify({ error: '최대 10MB 크기의 파일만 업로드 가능합니다.' }),
      { status: 400 }
    );
  }

  if (file.type !== 'application/pdf') {
    return new Response(
      JSON.stringify({ error: '.pdf 유형의 파일만 업로드 가능합니다.' }),
      { status: 400 }
    );
  }

  try {
    const fileName = `${crypto.randomUUID()}-${Date.now()}-${file.name}`;
    const filePath = `pdf-files/${fileName}`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME as string,
      Key: filePath,
      ContentType: file.type
    });

    const presignedUrl = await getSignedUrl(S3, command, { expiresIn: 60 });

    return new Response(JSON.stringify({ url: presignedUrl, key: filePath }), {
      status: 200
    });
  } catch (error) {
    console.error('Error uploading file to Storage', error);
    return new Response(
      JSON.stringify({ error: 'Failed to upload file. Please try again.' }),
      { status: 500 }
    );
  }
}
