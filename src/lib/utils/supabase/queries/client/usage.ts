import { ErrorClass } from '@/lib/error';
import { createBrowserSupabaseClient } from '../../client';
import { MonthlyUsage } from '@/types/usage';

// 현재 사용량 확인
export async function getMonthlyUsage(): Promise<MonthlyUsage> {
  const supabase = createBrowserSupabaseClient();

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
