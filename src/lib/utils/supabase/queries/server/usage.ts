import { ErrorClass } from '@/lib/error';
import {
  createAdminSupabaseClient,
  createServerSupabaseClient
} from '../../server';
import { toCamelKey } from '@/lib/utils/toCamelCase';
import { MonthlyUsage } from '@/types/usage';

// 현재 사용량 확인
export async function getMonthlyUsage(): Promise<MonthlyUsage> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from('monthly_translation_usage')
    .select('used_chars')
    .maybeSingle();

  if (error) {
    console.error('❌ 사용량 조회 실패: ', error);
    throw new ErrorClass('사용량 확인에 실패했습니다.');
  }

  return { usedChars: data?.used_chars ?? 0 };
}

// 사용량 검사
export async function checkUsage({
  userId,
  charCount
}: {
  userId: string;
  charCount: number;
}): Promise<{
  allowed: boolean;
  used: number;
  maxLimit: number;
}> {
  const supabase = createAdminSupabaseClient();

  const { data, error } = await supabase
    .rpc('check_translation_usage', {
      p_user_id: userId,
      p_char_count: charCount
    })
    .single();

  if (error || !data) {
    console.error('❌ 사용량 제한 조회 실패: ', error);
    throw new ErrorClass('사용량 확인에 실패했습니다.');
  }

  return toCamelKey(data);
}

// 로그 추가
export async function insertUsageLog({
  userId,
  charCount,
  isCacheHit,
  targetLang
}: {
  userId: string;
  charCount: number;
  isCacheHit: boolean;
  targetLang: string;
}): Promise<void> {
  const supabase = createAdminSupabaseClient();
  if (!userId) throw new ErrorClass('로그인이 필요합니다.');

  const { error } = await supabase.from('translation_usage').insert({
    user_id: userId,
    char_count: charCount,
    is_cache_hit: isCacheHit,
    target_lang: targetLang
  });

  if (error) {
    console.error('❌ 사용량 로그 추가 실패');
  }
}
