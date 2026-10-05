import {
  findGlobalDictionaryEntry,
  insertGlobalDictionaryEntry
} from '@/lib/utils/supabase/queries/server/translate';
import {
  checkUsage,
  insertUsageLog
} from '@/lib/utils/supabase/queries/server/usage';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { isWord } from '@/lib/utils/textValidation';
import { DeepLResponse } from '@/types/translate';
import { NextRequest, NextResponse } from 'next/server';

const DEEPL_API_URL = 'https://api-free.deepl.com/v2/translate';

export async function POST(request: NextRequest) {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ code: 'FORBIDDEN' }, { status: 500 });
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 번역 불가
  if (!user) {
    return NextResponse.json({ code: 'UNAUTHORIZED' }, { status: 401 });
  }

  // JSON 파싱 방어 로직
  let body;
  try {
    body = await request.json();
  } catch (error: unknown) {
    console.error('🚨 JSON 파싱 에러:', error);
    return NextResponse.json({ code: 'INVALID_REQUEST' }, { status: 400 });
  }

  const { text, targetLang } = body;

  // 타입 체크
  if (typeof text !== 'string' || typeof targetLang !== 'string') {
    return NextResponse.json({ code: 'INVALID_REQUEST' }, { status: 400 });
  }

  const trimmed = text.trim();
  const charCount = [...trimmed].length;

  // 필드 존재 여부
  if (charCount === 0 || !targetLang) {
    return NextResponse.json({ code: 'EMPTY_VALUE' }, { status: 400 });
  }

  // 입력된 단어/문장 길이 확인: 1 ~ 500자
  if (charCount > 500) {
    return NextResponse.json({ code: 'TOO_LONG', limit: 500 }, { status: 400 });
  }

  // TODO: DEEPL 번역 가능 언어 리스트에서 유효한 언어인지 체크

  try {
    // 1. 캐시 조회
    const cached = await findGlobalDictionaryEntry({
      sourceText: trimmed,
      targetLang: targetLang
    });
    if (cached) {
      await insertUsageLog({
        userId: user.id,
        charCount,
        isCacheHit: true,
        targetLang
      });
      return NextResponse.json(
        {
          translatedText: cached.translationResult.text,
          detectedSourceLang: cached.sourceLang
        },
        { status: 200 }
      );
    }

    // 캐시 미스일 때만 월 사용량 검사
    const usage = await checkUsage({ userId: user.id, charCount });
    if (!usage.allowed) {
      return NextResponse.json(
        {
          code: 'MONTHLY_LIMIT_EXCEEDED',
          used: usage.used,
          limit: usage.maxLimit
        },
        { status: 429 }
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
        text: [trimmed],
        target_lang: targetLang
      })
    });

    if (!response.ok) {
      console.error('DeepL API 에러: ', response.status, await response.text());
      // TODO: 반환 status에 따라 분기처리
      return NextResponse.json({ code: 'TRANSLATION_FAILED' }, { status: 502 });
    }

    const data: DeepLResponse = await response.json();

    // 번역 성공 시 사용량 기록 로그 추가
    await insertUsageLog({
      userId: user.id,
      charCount,
      isCacheHit: false,
      targetLang
    });

    const translatedText = data.translations[0].text;
    const detectedSourceLang = data.translations[0].detected_source_language;

    // 3. 번역 결과를 global 사전에 저장 - 단어만 저장
    if (isWord(trimmed)) {
      await insertGlobalDictionaryEntry({
        props: {
          sourceText: trimmed,
          sourceLang: detectedSourceLang,
          targetLang: targetLang,
          translationResult: data.translations[0]
        }
      });
    }

    return NextResponse.json(
      {
        sourceText: trimmed,
        translatedText,
        detectedSourceLang
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Translation failed', error);
    return NextResponse.json({ code: 'INTERNAL_ERROR' }, { status: 500 });
  }
}
