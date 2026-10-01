SET local check_function_bodies = off;

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "service_role";

CREATE TABLE "public"."files" (
  "file_id"    uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "user_id"    uuid                     NOT NULL,
  "file_name"  character varying        NOT NULL,
  "file_size"  bigint                   NOT NULL,
  "file_type"  character varying        NOT NULL,
  "r2_key"     character varying        NOT NULL,
  "expires_at" timestamp with time zone DEFAULT (now() + '3 mons'::interval),
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "files_file_type_check" CHECK (((file_type)::text = 'application/pdf'::text)),
  CONSTRAINT "files_pkey" PRIMARY KEY (file_id)
);

ALTER TABLE "public"."files"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."global_dictionary" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "source_text"        text                     NOT NULL,
  "source_lang"        character varying        NOT NULL,
  "target_lang"        character varying        NOT NULL,
  "translation_result" jsonb                    NOT NULL,
  "created_at"         timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "global_dictionary_pkey" PRIMARY KEY (id),
  CONSTRAINT "global_dictionary_source_text_target_lang_key" UNIQUE (source_text, target_lang)
);

ALTER TABLE "public"."global_dictionary"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."notes" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "title"      character varying(255)   NOT NULL,
  "user_id"    uuid                     NOT NULL,
  "file_id"    uuid,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "notes_pkey" PRIMARY KEY (id),
  CONSTRAINT "notes_user_id_file_id_key" UNIQUE (user_id, file_id)
);

ALTER TABLE "public"."notes"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."user_vocabs" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "user_id"         uuid                     NOT NULL,
  "file_id"         uuid,
  "source_text"     character varying        NOT NULL,
  "translated_text" character varying        NOT NULL,
  "target_lang"     character varying        NOT NULL,
  "created_at"      timestamp with time zone NOT NULL DEFAULT now(),
  "note_id"         uuid,
  "is_know"         boolean                  DEFAULT false,
  "source_lang"     character varying,
  CONSTRAINT "user_vocabs_pkey" PRIMARY KEY (id),
  CONSTRAINT "user_vocabs_user_id_source_text_target_lang_key" UNIQUE NULLS NOT DISTINCT (user_id, source_text, target_lang)
);

ALTER TABLE "public"."user_vocabs"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."users" (
  "user_id"    uuid                     NOT NULL,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "email"      character varying,
  CONSTRAINT "users_pkey" PRIMARY KEY (user_id)
);

ALTER TABLE "public"."users"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."word_position" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "file_id"         uuid                     NOT NULL,
  "source_text"     character varying        NOT NULL,
  "translated_text" character varying        NOT NULL,
  "target_lang"     character varying        NOT NULL,
  "position"        jsonb                    NOT NULL,
  "created_at"      timestamp with time zone NOT NULL DEFAULT now(),
  "user_id"         uuid                     NOT NULL,
  "vocab_id"        uuid,
  "source_lang"     character varying,
  CONSTRAINT "word_position_pkey" PRIMARY KEY (id),
  CONSTRAINT "word_position_unique" UNIQUE (user_id, file_id, "position", target_lang)
);

ALTER TABLE "public"."word_position"
  ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.delete_vocab (
  p_vocab_id uuid
)
  RETURNS json
  LANGUAGE plpgsql
  AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_file_id uuid;
  v_source_text varchar;
  v_target_lang varchar;
BEGIN
  -- 1. 로그인 여부 확인
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'UNAUTHORIZED' USING ERRCODE = '42501';
  END IF;

  -- 2. 단어 존재 여부 확인
  
  -- 3. 단어 삭제
  DELETE FROM public.user_vocabs
  WHERE id = p_vocab_id
    AND user_id = v_user_id
  RETURNING file_id, source_text, target_lang
  INTO v_file_id, v_source_text, v_target_lang;

  IF NOT FOUND THEN 
    RETURN NULL;
  END IF;

  IF v_file_id IS NOT NULL THEN
    DELETE FROM public.word_position
    WHERE user_id = v_user_id
      AND file_id = v_file_id
      AND source_text = v_source_text
      AND target_lang = v_target_lang;
  END IF;
END;
$function$;

REVOKE ALL ON FUNCTION "public"."delete_vocab"(uuid) FROM "anon", "authenticated", "service_role";

CREATE OR REPLACE FUNCTION public.get_note_detail (
  p_note_id uuid
)
  RETURNS json
  LANGUAGE plpgsql
  AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_note record;
BEGIN
  -- 1. 로그인 여부 확인
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'UNAUTHORIZED' USING ERRCODE = '42501';
  END IF;

  -- 2. 노트 존재 여부 확인
  SELECT * INTO v_note FROM notes
  WHERE id = p_note_id AND user_id = v_user_id;

  IF NOT FOUND THEN 
    RAISE EXCEPTION 'NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;

  RETURN json_build_object(
    'note', json_build_object(
        'id', v_note.id,
        'title', v_note.title,
        'fileId', v_note.file_id,
        'createdAt', v_note.created_at,
        'updatedAt', v_note.updated_at,
        'vocabCount', (SELECT COUNT(*) FROM public.user_vocabs uv WHERE uv.note_id = v_note.id) -- 노트에 포함된 단어 개수
    ),
    'vocabs', (
      SELECT COALESCE(json_agg(
        json_build_object(
          'id', uv.id,
          'sourceLang', uv.source_lang,
          'sourceText', uv.source_text,
          'translatedText', uv.translated_text,
          'targetLang', uv.target_lang,
          'createdAt', uv.created_at,
          'isKnow', uv.is_know
        )
        ORDER BY uv.created_at DESC, uv.id DESC
      ), '[]'::json)
      FROM user_vocabs uv
      WHERE uv.note_id = p_note_id AND uv.user_id = v_user_id
    )
  );
END;
$function$;

REVOKE ALL ON FUNCTION "public"."get_note_detail"(uuid) FROM "anon", "authenticated", "service_role";

CREATE OR REPLACE FUNCTION public.get_user_info()
  RETURNS jsonb
  LANGUAGE plpgsql
  AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_user_email text;
  v_created_at timestamptz;
  parts text[];
  local_part text;
  domain_part text;
  masked_local text;
BEGIN
  -- 1. 로그인 여부 확인
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'UNAUTHORIZED' USING ERRCODE = '42501';
  END IF;

  SELECT email, created_at INTO v_user_email, v_created_at
  FROM users
  WHERE users.user_id = v_user_id;

  -- 2. 유저를 못 찾은 경우 방어
  IF v_user_email IS NULL THEN
    RAISE EXCEPTION 'USER_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;

  -- 3. 이메일을 @ 기준으로 분리
  parts := string_to_array(v_user_email, '@');
  local_part := parts[1];
  domain_part := parts[2];

  -- 4. 앞 2글자만 남기고 나머지는 *처리 (짧으면 1글자만 남김)
  IF length(local_part) <= 2 THEN
    masked_local := left(local_part,1) || repeat('*', GREATEST(length(local_part) - 1, 1));
  ELSE
    masked_local := left(local_part,2) || repeat('*', length(local_part) - 2);
  END IF;

  RETURN json_build_object(
    'maskedEmail', masked_local || '@' || domain_part,
    'createdAt', v_created_at
  );
END;
$function$;

REVOKE ALL ON FUNCTION "public"."get_user_info"() FROM "anon", "authenticated", "service_role";

CREATE OR REPLACE FUNCTION public.handle_new_user()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SECURITY DEFINER
  AS $function$begin
  insert into public.users (user_id, email)
  values (new.id, new.email);
  return new;
end;$function$;

REVOKE ALL ON FUNCTION "public"."handle_new_user"() FROM "anon", "authenticated", "service_role";

CREATE OR REPLACE FUNCTION public.rls_auto_enable()
  RETURNS event_trigger
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO 'pg_catalog'
  AS $function$
DECLARE
  cmd record;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        EXECUTE format('alter table if exists %s enable row level security', cmd.object_identity);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$;

REVOKE ALL ON FUNCTION "public"."rls_auto_enable"() FROM "anon", "authenticated", "service_role";

CREATE OR REPLACE FUNCTION public.save_word (
  p_file_id         uuid,
  p_source_text     character varying,
  p_translated_text character varying,
  p_source_lang     character varying,
  p_target_lang     character varying,
  p_position        jsonb,
  p_save_to_note    boolean
)
  RETURNS uuid
  LANGUAGE plpgsql
  AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_note_id uuid;
  v_file_name text;
  v_vocab_id uuid;
BEGIN
  -- 1. 로그인 여부 확인
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'UNAUTHORIZED' USING ERRCODE = '42501';
  END IF;

  -- 2. 노트에 저장
  IF p_save_to_note THEN
    -- file_id로 노트를 찾아 단어 추가
    SELECT file_name INTO v_file_name FROM public.files WHERE file_id = p_file_id;
    INSERT INTO public.notes (user_id, file_id, title)
    VALUES (v_user_id, p_file_id, COALESCE(v_file_name, '제목 없음'))
    ON CONFLICT (user_id, file_id) DO NOTHING
    RETURNING id INTO v_note_id;

    -- 노트에 단어 최초 저장이면 노트 생성
    IF v_note_id IS NULL THEN
      SELECT id INTO v_note_id FROM public.notes
      WHERE user_id = v_user_id AND file_id = p_file_id;
    END IF;
  ELSE
    v_note_id := NULL;
  END IF;

  -- 3. 단어장에는 항상 저장 (필수)
  INSERT INTO public.user_vocabs (user_id, file_id, source_text, source_lang, translated_text, target_lang, note_id, is_know)
  VALUES (v_user_id, p_file_id, p_source_text, p_source_lang, p_translated_text, p_target_lang, v_note_id, false)
  ON CONFLICT (user_id, source_text, target_lang)
  DO UPDATE SET
    file_id = EXCLUDED.file_id,
    note_id = COALESCE(EXCLUDED.note_id, public.user_vocabs.note_id),
    translated_text = EXCLUDED.translated_text,
    created_at = now()
  RETURNING id INTO v_vocab_id;

  -- 4. 단어 저장할 경우, 위치 테이블에 단어 위치 저장
  -- 동일한 위치면 저장하지 않음
  INSERT INTO public.word_position (file_id, source_text, source_lang, translated_text, target_lang, position, user_id, vocab_id)
  VALUES (p_file_id, p_source_text, p_source_lang, p_translated_text, p_target_lang, p_position, v_user_id, v_vocab_id)
  ON CONFLICT (user_id, file_id, position, target_lang) DO NOTHING;

  -- 4. 저장 후 note_id를 반환 (전체 단어장은 반환 X 단순 알림만)
  RETURN v_note_id;
END;
$function$;

REVOKE ALL
  ON FUNCTION "public"."save_word"(uuid, character varying, character varying, character varying, character varying, jsonb, boolean)
  FROM "anon", "authenticated", "service_role";

CREATE OR REPLACE FUNCTION public.updated_note_trigger()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  AS $function$
begin
  if tg_op = 'DELETE' then
    update notes set updated_at = now() where id = old.note_id;
    return old;
  end if;

  update notes set updated_at = now() where id = new.note_id;

  -- 단어가 다른 노트로 이동한 경우 이전 노트도 갱신
  if tg_op = 'UPDATE' and new.note_id is distinct from old.note_id then
    update notes set updated_at = now() where id = old.note_id;
  end if;

  return new;
end;
$function$;

REVOKE ALL ON FUNCTION "public"."updated_note_trigger"() FROM "anon", "authenticated", "service_role";

ALTER TABLE "public"."notes"
  ADD CONSTRAINT "notes_file_id_fkey" FOREIGN KEY (file_id) REFERENCES public.files(file_id) ON DELETE SET NULL;

ALTER TABLE "public"."user_vocabs"
  ADD CONSTRAINT "user_vocabs_file_id_fkey" FOREIGN KEY (file_id) REFERENCES public.files(file_id) ON DELETE SET NULL;

ALTER TABLE "public"."user_vocabs"
  ADD CONSTRAINT "user_vocabs_note_id_fkey" FOREIGN KEY (note_id) REFERENCES public.notes(id) ON DELETE SET NULL;

ALTER TABLE "public"."files"
  ADD CONSTRAINT "files_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;

ALTER TABLE "public"."notes"
  ADD CONSTRAINT "notes_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;

ALTER TABLE "public"."user_vocabs"
  ADD CONSTRAINT "user_vocabs_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;

ALTER TABLE "public"."users"
  ADD CONSTRAINT "users_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."word_position"
  ADD CONSTRAINT "word_position_file_id_fkey" FOREIGN KEY (file_id) REFERENCES public.files(file_id) ON DELETE CASCADE;

ALTER TABLE "public"."word_position"
  ADD CONSTRAINT "word_position_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;

ALTER TABLE "public"."word_position"
  ADD CONSTRAINT "word_position_vocab_id_fkey" FOREIGN KEY (vocab_id) REFERENCES public.user_vocabs(id) ON DELETE CASCADE;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER vocab_note_insert_delete
  AFTER INSERT OR DELETE ON public.user_vocabs
  FOR EACH ROW
  EXECUTE FUNCTION public.updated_note_trigger();

CREATE TRIGGER vocab_note_update
  AFTER UPDATE OF source_text, translated_text, note_id ON public.user_vocabs
  FOR EACH ROW
  WHEN
    ((((old.source_text)::text IS DISTINCT FROM (new.source_text)::text) OR ((old.translated_text)::text IS DISTINCT FROM (new.translated_text)::text) OR (old.note_id IS DISTINCT
    FROM new.note_id)))
  EXECUTE FUNCTION public.updated_note_trigger();

CREATE POLICY "Users can delete their own files" ON "public"."files"
  FOR DELETE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can insert their own files" ON "public"."files"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can view their own files" ON "public"."files"
  FOR SELECT
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Authenticated users can insert dictionary" ON "public"."global_dictionary"
  FOR INSERT
  TO "authenticated"
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view dictionary" ON "public"."global_dictionary"
  FOR SELECT
  TO "authenticated"
  USING (true);

CREATE POLICY "Users can delete their own notes" ON "public"."notes"
  FOR DELETE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can insert their own notes" ON "public"."notes"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can update their own notes" ON "public"."notes"
  FOR UPDATE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id))
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can view their own notes" ON "public"."notes"
  FOR SELECT
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Authenticated users can delete their own vocabs" ON "public"."user_vocabs"
  FOR DELETE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Authenticated users can insert their own vocabs" ON "public"."user_vocabs"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Authenticated users can update their own vocabs" ON "public"."user_vocabs"
  FOR UPDATE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id))
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Authenticated users can view their own vocabs" ON "public"."user_vocabs"
  FOR SELECT
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can update own profile" ON "public"."users"
  FOR UPDATE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id))
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can view own profile" ON "public"."users"
  FOR SELECT
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can delete their own note word position" ON "public"."word_position"
  FOR DELETE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can insert their own note word position" ON "public"."word_position"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can update their own word position" ON "public"."word_position"
  FOR UPDATE
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id))
  WITH CHECK ((( SELECT auth.uid() AS uid) = user_id));

CREATE POLICY "Users can view their own note word position" ON "public"."word_position"
  FOR SELECT
  TO "authenticated"
  USING ((( SELECT auth.uid() AS uid) = user_id));

CREATE EVENT TRIGGER "ensure_rls"
  ON ddl_command_end
  WHEN TAG IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
  EXECUTE FUNCTION "public"."rls_auto_enable"();

GRANT EXECUTE ON FUNCTION "public"."delete_vocab"(uuid) TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."delete_vocab"(uuid) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."delete_vocab"(uuid) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_note_detail"(uuid) TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."get_note_detail"(uuid) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_note_detail"(uuid) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_user_info"() TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."get_user_info"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."get_user_info"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."handle_new_user"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."rls_auto_enable"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."save_word"(uuid, character varying, character varying, character varying, character varying, jsonb, boolean) TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."save_word"(uuid, character varying, character varying, character varying, character varying, jsonb, boolean) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."save_word"(uuid, character varying, character varying, character varying, character varying, jsonb, boolean) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."updated_note_trigger"() TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."updated_note_trigger"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."updated_note_trigger"() TO "postgres";

REVOKE ALL ON TABLE "public"."files" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."files" TO "anon";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."files" TO "authenticated";

REVOKE ALL ON TABLE "public"."files" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."files" TO "postgres";

REVOKE ALL ON TABLE "public"."files" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."files" TO "service_role";

REVOKE ALL ON TABLE "public"."global_dictionary" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."global_dictionary" TO "anon";

REVOKE ALL ON TABLE "public"."global_dictionary" FROM "authenticated";

GRANT INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE ON TABLE "public"."global_dictionary" TO "authenticated";

REVOKE ALL ON TABLE "public"."global_dictionary" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."global_dictionary" TO "postgres";

REVOKE ALL ON TABLE "public"."global_dictionary" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."global_dictionary" TO "service_role";

REVOKE ALL ON TABLE "public"."notes" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."notes" TO "anon";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notes" TO "authenticated";

REVOKE ALL ON TABLE "public"."notes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notes" TO "postgres";

REVOKE ALL ON TABLE "public"."notes" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."notes" TO "service_role";

REVOKE ALL ON TABLE "public"."user_vocabs" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."user_vocabs" TO "anon";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."user_vocabs" TO "authenticated";

REVOKE ALL ON TABLE "public"."user_vocabs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."user_vocabs" TO "postgres";

REVOKE ALL ON TABLE "public"."user_vocabs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."user_vocabs" TO "service_role";

REVOKE ALL ON TABLE "public"."users" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."users" TO "anon";

REVOKE ALL ON TABLE "public"."users" FROM "authenticated";

GRANT MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."users" TO "authenticated";

REVOKE ALL ON TABLE "public"."users" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."users" TO "postgres";

REVOKE ALL ON TABLE "public"."users" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."users" TO "service_role";

REVOKE ALL ON TABLE "public"."word_position" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."word_position" TO "anon";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."word_position" TO "authenticated";

REVOKE ALL ON TABLE "public"."word_position" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."word_position" TO "postgres";

REVOKE ALL ON TABLE "public"."word_position" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."word_position" TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLES TO "service_role";

