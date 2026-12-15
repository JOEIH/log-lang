-- 기존 파일 만료일 90일로 통일
update public.files
  set expires_at = created_at + interval '90 days';

-- DB 수정
alter table public.files
  alter column expires_at set default (now() + interval '90 days');

