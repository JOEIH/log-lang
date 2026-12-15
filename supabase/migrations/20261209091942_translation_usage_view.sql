grant select on public.translation_usage to authenticated;

create policy "users can read own usage"
on public.translation_usage for select to authenticated
using ((select auth.uid()) = user_id);

create view public.monthly_translation_usage
with (security_invoker = true) as
select user_id, sum(char_count)::int as used_chars 
from public.translation_usage
where is_cache_hit = false
  and created_at >= (date_trunc('month', now() at time zone 'Asia/Seoul') at time zone 'Asia/Seoul')
group by user_id;

revoke all on public.monthly_translation_usage from anon;
grant select on public.monthly_translation_usage to authenticated;
grant select on public.monthly_translation_usage to service_role;

-- 사용량 계산 rpc가 view 읽도록 수정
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
    select coalesce(sum(used_chars), 0)::int as total_used
    from public.monthly_translation_usage
    where user_id = p_user_id
  )
  select total_used + p_char_count <= 18000, total_used, 18000
  from monthly_usage;
$$;