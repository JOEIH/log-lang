CREATE OR REPLACE FUNCTION get_note_detail (
  p_note_id uuid
)
RETURNS json
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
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
        'fileId', (SELECT f.file_id FROM public.files f WHERE f.file_id = v_note.file_id AND f.expires_at > now()), -- 만료되지 않은 파일 id만 조회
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
$$;
