import { LanguageData } from '@/types/deepl';
import { NextResponse } from 'next/server';

const DEEPL_API_URL =
  'https://api-free.deepl.com/v3/languages?resource=translate_text';

export async function GET() {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'API Key가 설정되지 않았습니다.' },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(DEEPL_API_URL, {
      method: 'GET',
      headers: {
        Authorization: `DeepL-Auth-Key ${apiKey}`
      },
      next: { revalidate: 60 * 60 * 24 * 7 }
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: '언어 목록을 가져오는 데 실패했습니다.' },
        { status: response.status }
      );
    }

    const data: LanguageData[] = await response.json();
    // lang을 대문자로 변환
    const toUpperLangName = data.map((data) => ({
      ...data,
      lang: data.lang.toUpperCase()
    }));
    return NextResponse.json(toUpperLangName);
  } catch (error) {
    console.error('Failed to fetch languages', error);
    return NextResponse.json(
      { error: 'DeepL 서버에 연결할 수 없습니다.' },
      { status: 502 }
    );
  }
}
