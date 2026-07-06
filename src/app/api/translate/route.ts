import {
  findGlobalDictionaryEntry,
  insertGlobalDictionaryEntry
} from '@/lib/utils/supabase/queries/server/translate';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { isWord } from '@/lib/utils/textValidation';
import { DeepLResponse } from '@/types/translate';
import { NextRequest, NextResponse } from 'next/server';

const DEEPL_API_URL = 'https://api-free.deepl.com/v2/translate';

export async function POST(request: NextRequest) {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'API Key가 설정되지 않았습니다.' },
      { status: 500 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 번역 불가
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

  const { text, targetLang } = body;

  // 필드 존재 여부
  if (!text || !targetLang) {
    return NextResponse.json(
      { error: '번역할 단어와 언어를 입력해주세요!' },
      { status: 400 }
    );
  }

  // 타입 체크
  if (typeof text !== 'string' || typeof targetLang !== 'string') {
    return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 400 });
  }

  // 입력된 단어/문장 길이 확인: 1 ~ 500자
  if (text.trim().length === 0) {
    return NextResponse.json(
      { error: '입력된 단어/문장이 존재하지 않습니다. 다시 시도해주세요.' },
      { status: 400 }
    );
  } else if (text.length > 500) {
    return NextResponse.json(
      { error: '한 번에 500자 이하만 번역 가능합니다.' },
      { status: 400 }
    );
  }

  // TODO: DEEPL 번역 가능 언어 리스트에서 유효한 언어인지 체크

  try {
    // 1. 캐시 조회
    const cached = await findGlobalDictionaryEntry({
      sourceText: text,
      targetLang: targetLang.toLowerCase()
    });
    if (cached) {
      return NextResponse.json(
        {
          translatedText: cached.translationResult.text,
          detectedSourceLang: cached.sourceLang
        },
        { status: 200 }
      );
    }

    // 2. 사전에 없으면 DeepL 호출 후 번역
    const response = await fetch(DEEPL_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `DeepL-Auth-Key ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: [text],
        target_lang: targetLang
      })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('DeepL API 에러: ', error);
      // TODO: 반환 status에 따라 분기처리
      return NextResponse.json(
        { error: '번역에 실패했습니다. 잠시 후 다시 시도해주세요.' },
        { status: response.status }
      );
    }

    const data: DeepLResponse = await response.json();
    const translatedText = data.translations[0].text;
    const detectedSourceLang = data.translations[0].detected_source_language;

    // 3. 번역 결과를 global 사전에 저장 - 단어만 저장
    if (isWord(text)) {
      await insertGlobalDictionaryEntry({
        props: {
          sourceText: text,
          sourceLang: detectedSourceLang,
          targetLang: targetLang.toLowerCase(),
          translationResult: data.translations[0]
        }
      });
    }

    return NextResponse.json(
      {
        translatedText,
        detectedSourceLang
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Translation failed', error);
    return NextResponse.json(
      { error: '번역에 실패했습니다.' },
      { status: 500 }
    );
  }
}
