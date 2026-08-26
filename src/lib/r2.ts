import {
  DeleteObjectCommand,
  DeleteObjectsCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// r2 버킷 클라이언트 세팅
export const S3 = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!
  }
});

// 업로드
export async function getPutPresignedUrl(filePath: string, fileType: string) {
  const command = new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: filePath,
    ContentType: fileType
  });

  return getSignedUrl(S3, command, { expiresIn: 60 });
}

// 조회
export async function getGetPresignedUrl(r2Key: string) {
  const command = new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: r2Key
  });
  return getSignedUrl(S3, command, { expiresIn: 3600 });
}

// 삭제
export async function removeFile(key: string) {
  await S3.send(
    new DeleteObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME!,
      Key: key
    })
  );
}

// 여러 파일 한 번에 삭제
export async function removeFiles(keys: string[]) {
  if (keys.length === 0) return [];

  const response = await S3.send(
    new DeleteObjectsCommand({
      Bucket: process.env.R2_BUCKET_NAME!,
      Delete: {
        Objects: keys.map((key) => ({ Key: key })),
        Quiet: true // 성공한 건 생략하고 실패한 것만 errors 배열에 넣음
      }
    })
  );

  return response.Errors?.map((e) => e.Key ?? '알 수 없는 키') ?? [];
}
