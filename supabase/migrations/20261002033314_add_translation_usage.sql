CREATE TABLE public.translation_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(user_id) on delete cascade,
  char_count int not null, -- 번역 문자 개수(문자열 길이)
  is_cache_hit boolean not null default false, -- global_dictionary 캐시 사용해 번역
  target_lang text not null, 
  created_at timestamptz not null default now()
);

-- 월별 횟수 조회를 위해 인덱스 작성
CREATE index translation_usage_user_created_idx
  ON public.translation_usage (user_id, created_at);

-- RLS 활성화
ALTER TABLE public.translation_usage ENABLE ROW LEVEL SECURITY;

-- 권한 설정(사용자가 직접 조작 불가능한 테이블)
-- service role 만 허용
REVOKE ALL ON public.translation_usage FROM anon, authenticated;
GRANT SELECT, INSERT ON public.translation_usage TO service_role;