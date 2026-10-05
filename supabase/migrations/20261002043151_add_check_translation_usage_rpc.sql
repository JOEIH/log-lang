-- 사용량 계산 rpc 
create or replace function public.check_translation_usage(
  p_user_id uuid,
  p_char_count int
)
returns table (allowed boolean, used int, max_limit int)
language sql
stable
set search_path = ''
as $$ 
  with monthly_usage as (
    select coalesce(sum(char_count), 0)::int as total_used
    from public.translation_usage
    where user_id = p_user_id
      and is_cache_hit = false
      and created_at >= (date_trunc('month', now() at time zone 'Asia/Seoul') at time zone 'Asia/Seoul')
  )
  select total_used + p_char_count <= 18000, total_used, 18000
  from monthly_usage;
$$;

-- 서버(service role)만 호출 가능
revoke execute on function public.check_translation_usage(uuid, int) from public, anon, authenticated;
grant execute on function public.check_translation_usage(uuid, int) to service_role;