-- =====================================================================
-- مدينة العلم — ترقية ٤٠: كود المعلم بيفتح كتاب
--   الطالب بياخد كود من معلمه، ويفتح بيه كتاب من المنهج كله بدون ذهب.
--   الملكية بتتكتب في نفس مكان ملكية الشراء (S.owned في اللعبة، وبتترحّل
--   للسيرفر مع student_state) — عشان شاشة المنهج تفتح الكتاب فورًا.
--
--   اللي بيعمله الملف:
--     ١) بيوسّع grant_codes تقبل نوع 'book'، وبيضيف عمود book_id.
--     ٢) دالة admin_book_code_create — الإدارة/المعلم بيعمل كود لكتاب معيّن.
--     ٣) دالة student_book_code_redeem — الطالب بيفتح الكتاب بالكود.
--     ٤) دالة teacher_book_codes — قايمة أكواد الكتب (للمعلم/الإدارة).
--
--   قواعد:
--     • كود الكتاب ما يتحسبش مرتين لنفس الطالب.
--     • ما يعديش max_uses (بيتحسب من سجل grant_redemptions جوّه نفس القفل).
--     • الكود المنتهي أو الموقوف أو بتاع معلم/فصل تاني ما يشتغلش.
--     • الكود ما بيديش ذهب ولا نقاط — بيفتح كتاب بس.
--
--   آمن يتنفذ أكتر من مرة (if not exists / drop constraint if exists).
--   مفيش حذف ولا لمس لبيانات موجودة.
-- =====================================================================
begin;

-- ---------------------------------------------------------------- ١) النوع والعمود
alter table public.grant_codes drop constraint if exists grant_codes_kind_check;
alter table public.grant_codes add constraint grant_codes_kind_check
  check (kind in ('gold', 'xp', 'book'));

alter table public.grant_codes add column if not exists book_id text;

-- كود الكتاب لازم يكون معاه كتاب، والأنواع التانية ما يبقاش معاها كتاب
alter table public.grant_codes drop constraint if exists grant_codes_book_target;
alter table public.grant_codes add constraint grant_codes_book_target
  check (
    (kind = 'book' and book_id is not null and btrim(book_id) <> '')
    or (kind <> 'book' and book_id is null)
  );

create index if not exists grant_codes_book_idx
  on public.grant_codes (book_id) where book_id is not null;

-- ---------------------------------------------------------------- ٢) مولّد كود الكتاب
-- BOOK-XXXXX — بادئة مختلفة عن GOLD-/XP- عشان الطالب ما يلخبطش بينهم
create or replace function public.book_code_make()
returns text
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  v_alpha text := '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  v_try int := 0;
  v_code text;
  i int;
begin
  loop
    v_try := v_try + 1;
    v_code := 'BOOK-';
    for i in 1..5 loop
      v_code := v_code || substr(v_alpha, 1 + floor(random() * length(v_alpha))::int, 1);
    end loop;
    exit when not exists (select 1 from public.grant_codes g where g.code = v_code);
    if v_try > 40 then
      raise exception 'code_gen_failed' using errcode = 'P0001';
    end if;
  end loop;
  return v_code;
end $$;

revoke all on function public.book_code_make() from public, anon, authenticated;

-- ---------------------------------------------------------------- ٣) إنشاء كود كتاب
create or replace function public.admin_book_code_create(
  p_class_id   uuid,
  p_book_id    text,
  p_max_uses   integer default null,
  p_expires_at timestamptz default null,
  p_note       text default null
)
returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  v_uid   uuid := auth.uid();
  v_teach uuid;
  v_class public.classes;
  v_book  public.curriculum_books;
  v_code  text;
  v_id    uuid;
begin
  if v_uid is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;
  if not (exists (select 1 from public.admins a where a.user_id = v_uid)
          or exists (select 1 from public.teachers t where t.user_id = v_uid and t.disabled = false and t.deleted_at is null)) then
    raise exception 'not_allowed' using errcode = '42501';
  end if;

  if p_class_id is null then
    raise exception 'missing_class' using errcode = '22023';
  end if;
  if p_book_id is null or btrim(p_book_id) = '' then
    raise exception 'missing_book' using errcode = '22023';
  end if;
  if p_max_uses is not null and (p_max_uses < 1 or p_max_uses > 100000) then
    raise exception 'bad_max_uses' using errcode = '22023';
  end if;

  select * into v_class from public.classes c where c.id = p_class_id and c.archived = false;
  if v_class.id is null then
    raise exception 'class_not_found' using errcode = 'P0002';
  end if;
  if v_class.teacher_id is null then
    raise exception 'class_has_no_teacher' using errcode = '22023';
  end if;

  select * into v_book from public.curriculum_books b where b.id = p_book_id;
  if v_book.id is null then
    raise exception 'book_not_found' using errcode = 'P0002';
  end if;
  if not exists (select 1 from public.curriculum_book_docs d where d.book_id = p_book_id) then
    raise exception 'book_has_no_docs' using errcode = '22023';
  end if;

  v_teach := v_class.teacher_id;

  v_code := public.book_code_make();

  insert into public.grant_codes
    (code, kind, amount, teacher_id, class_id, max_uses, expires_at, note, created_by, book_id)
  values
    (v_code, 'book', 1, v_teach, p_class_id,
     p_max_uses, p_expires_at, p_note, v_uid, p_book_id)
  returning id into v_id;

  return jsonb_build_object(
    'ok', true, 'id', v_id, 'code', v_code, 'book_id', p_book_id,
    'book_name', v_book.name, 'class_id', p_class_id, 'max_uses', p_max_uses,
    'expires_at', p_expires_at
  );
end $$;

revoke all on function public.admin_book_code_create(uuid, text, integer, timestamptz, text) from public, anon;
grant execute on function public.admin_book_code_create(uuid, text, integer, timestamptz, text) to authenticated;

-- ---------------------------------------------------------------- ٤) استبدال الطالب
create or replace function public.student_book_code_redeem(p_token text, p_code text)
returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  st      public.students;
  g       public.grant_codes;
  v_norm  text := replace(replace(upper(btrim(coalesce(p_code, ''))), '-', ''), ' ', '');
  v_uses  bigint;
  v_book  public.curriculum_books;
  v_docs  jsonb;
begin
  st := public.auth_student(p_token);
  if st.id is null then
    raise exception 'bad_token' using errcode = '28000';
  end if;
  if st.deleted_at is not null then
    raise exception 'student_inactive' using errcode = '42501';
  end if;
  if v_norm = '' then
    raise exception 'missing_code' using errcode = '22023';
  end if;
  if v_norm like 'GOLD%' or v_norm like 'XP%' then
    raise exception 'not_a_book_code' using errcode = '22023';
  end if;

  -- قفل الصف: بيمنع إن طالبين ياخدوا آخر استخدام في نفس اللحظة
  select * into g
    from public.grant_codes
   where replace(upper(code), '-', '') = v_norm
     and deleted_at is null
   for update;

  if g.id is null then
    raise exception 'code_not_found' using errcode = 'P0002';
  end if;
  if g.kind <> 'book' then
    raise exception 'not_a_book_code' using errcode = '22023';
  end if;
  if not g.active then
    raise exception 'code_inactive' using errcode = '42501';
  end if;
  if g.expires_at is not null and g.expires_at <= now() then
    raise exception 'code_expired' using errcode = '42501';
  end if;

  -- الكود بتاع معلم الطالب؟
  if g.teacher_id is not null then
    if not exists (
      select 1 from public.classes c
       where c.id = st.class_id and c.teacher_id = g.teacher_id and c.archived = false
    ) then
      raise exception 'not_your_teacher' using errcode = '42501';
    end if;
  end if;
  -- الكود بتاع فصله؟
  if g.class_id is not null and g.class_id <> st.class_id then
    raise exception 'not_your_class' using errcode = '42501';
  end if;

  select count(*) into v_uses from public.grant_redemptions r where r.code_id = g.id;
  if g.max_uses is not null and v_uses >= g.max_uses then
    raise exception 'code_used_up' using errcode = '42501';
  end if;
  if exists (select 1 from public.grant_redemptions r where r.code_id = g.id and r.student_id = st.id) then
    raise exception 'already_used' using errcode = '23505';
  end if;

  select * into v_book from public.curriculum_books b where b.id = g.book_id;
  if v_book.id is null then
    raise exception 'book_not_found' using errcode = 'P0002';
  end if;

  -- وثائق الكتاب (من غير المحذوف)
  select coalesce(jsonb_agg(d.doc_id order by d.position, d.doc_id), '[]'::jsonb)
    into v_docs
    from public.curriculum_book_docs d
    join public.docs dc on dc.slug = d.doc_id and dc.deleted_at is null
   where d.book_id = g.book_id;

  if jsonb_array_length(v_docs) = 0 then
    raise exception 'book_has_no_docs' using errcode = '22023';
  end if;

  begin
    insert into public.grant_redemptions (code_id, student_id, class_id, kind, amount)
    values (g.id, st.id, st.class_id, 'book', 1);
  exception when unique_violation then
    raise exception 'already_used' using errcode = '23505';
  end;

  return jsonb_build_object(
    'ok', true,
    'code', g.code,
    'kind', 'book',
    'book_id', g.book_id,
    'book_name', v_book.name,
    'docs', v_docs
  );
end $$;

revoke all on function public.student_book_code_redeem(text, text) from public;
grant execute on function public.student_book_code_redeem(text, text) to anon, authenticated;

-- ---------------------------------------------------------------- ٥) قايمة أكواد الكتب
create or replace function public.teacher_book_codes(p_class_id uuid default null)
returns table (
  id uuid, code text, book_id text, book_name text, class_id uuid,
  max_uses integer, used bigint, expires_at timestamptz, active boolean,
  note text, created_at timestamptz
)
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;
  return query
    select g.id, g.code, g.book_id, coalesce(b.name, ''), g.class_id,
           g.max_uses,
           (select count(*) from public.grant_redemptions r where r.code_id = g.id),
           g.expires_at, g.active, g.note, g.created_at
      from public.grant_codes g
      left join public.curriculum_books b on b.id = g.book_id
     where g.kind = 'book'
       and g.deleted_at is null
       and (p_class_id is null or g.class_id = p_class_id)
       and (
         exists (select 1 from public.admins a where a.user_id = v_uid)
         or exists (select 1 from public.teachers t
                     where t.user_id = v_uid and t.disabled = false and t.deleted_at is null
                       and t.user_id = g.teacher_id)
       )
     order by g.created_at desc
     limit 200;
end $$;

revoke all on function public.teacher_book_codes(uuid) from public, anon;
grant execute on function public.teacher_book_codes(uuid) to authenticated;

-- ---------------------------------------------------------------- ٦) فحوص بعد التنفيذ
--   select proname from pg_proc where proname in
--     ('book_code_make','admin_book_code_create','student_book_code_redeem','teacher_book_codes');
--   select conname, pg_get_constraintdef(oid) from pg_constraint
--    where conrelid = 'public.grant_codes'::regclass and conname like 'grant_codes_%';

notify pgrst, 'reload schema';

commit;
