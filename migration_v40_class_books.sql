-- =====================================================================
-- مدينة العلم — ترقية ٤٠: منهج الفصل (كتب المعلم)
--   المعلم بيحدد الكتب المطلوبة لفصله، والطلاب اللي في الفصل بيلاقوها
--   مفتوحة عندهم في اللعبة من غير ذهب.
--
--   الملف بيعمل:
--     ١) جدول class_books (فصل ← كتاب)، مفتاح فريد على الاتنين.
--     ٢) teacher_class_books_set  — المعلم بيحط قايمة كتب الفصل كاملة
--        (بيضيف الجديد ويشيل اللي اتشال، مش بيمسح ويعيد).
--     ٣) student_class_books      — الطالب بيقرا كتب فصله (بتوكنه).
--     ٤) class_books_list         — قراءة كتب فصل معيّن (لشاشة المضيف).
--     ٥) admin_class_books_set    — نفس الحاجة للإدارة.
--
--   الصلاحيات:
--     • المعلم: auth.uid() → لازم يكون صاحب الفصل (classes.teacher_id)
--       أو أدمن. وممكن كمان بتوكن جلسة المضيف لو جدول جلسات الفصل موجود
--       (بيتأكد بـ to_regclass، فلو الترقية ٣٩ مش متنفذة الملف بيمشي عادي).
--     • الطالب: توكنه زي student_grant_redeem بالظبط.
--     • الجداول مقفولة بالكامل: كل الوصول عبر الدوال.
--
--   آمن يتنفذ أكتر من مرة. مفيش حذف ولا لمس لبيانات موجودة.
-- =====================================================================
begin;

-- ---------------------------------------------------------------- ١) الجدول
create table if not exists public.class_books (
  class_id   uuid not null references public.classes(id) on delete cascade,
  book_id    text not null references public.curriculum_books(id) on delete cascade,
  added_by   uuid,
  created_at timestamptz not null default now()
);

alter table public.class_books drop constraint if exists class_books_pkey;
alter table public.class_books add constraint class_books_pkey primary key (class_id, book_id);

create index if not exists class_books_book_idx on public.class_books (book_id);

alter table public.class_books enable row level security;
revoke all on public.class_books from public, anon, authenticated;

-- ---------------------------------------------------------------- ٢) المعلم: كتابة القايمة
-- p_book_ids = القايمة النهائية. اللي مش فيها بيتشال، والجديد بيتضاف.
-- p_host_token اختياري: توكن جلسة المضيف من شاشة المعلم في اللعبة.
create or replace function public.teacher_class_books_set(
  p_class_id   uuid,
  p_book_ids   text[],
  p_host_token text default null
)
returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  v_uid    uuid := auth.uid();
  v_class  public.classes;
  v_is_t   boolean := false;
  v_is_a   boolean := false;
  v_host   boolean := false;
  v_want   text[];
  v_added  text[];
  v_removed text[];
begin
  if p_class_id is null then
    raise exception 'missing_class' using errcode = '22023';
  end if;

  select * into v_class from public.classes c where c.id = p_class_id and c.archived = false;
  if v_class.id is null then
    raise exception 'class_not_found' using errcode = 'P0002';
  end if;

  -- (أ) المعلم/الأدمن بجلسة Supabase
  if v_uid is not null then
    v_is_a := exists (select 1 from public.admins a where a.user_id = v_uid);
    v_is_t := exists (
      select 1 from public.teachers t
       where t.user_id = v_uid and t.disabled = false and t.deleted_at is null
         and t.user_id = v_class.teacher_id
    );
  end if;

  -- (ب) توكن جلسة المضيف — بس لو جدول جلسات الفصل موجود (ترقية ٣٩)
  if not (v_is_a or v_is_t) and p_host_token is not null and btrim(p_host_token) <> '' then
    if to_regclass('public.class_sessions') is not null then
      execute
        'select exists (select 1 from public.class_sessions s
                         where s.class_id = $1
                           and (s.host_token = $2 or s.display_token = $2)
                           and coalesce(s.ended_at, ''infinity''::timestamptz) > now())'
        into v_host using p_class_id, p_host_token;
    end if;
  end if;

  if not (v_is_a or v_is_t or v_host) then
    raise exception 'not_allowed' using errcode = '42501';
  end if;

  -- تنضيف القايمة: من غير تكرار، ومن غير كتب مش موجودة
  select coalesce(array_agg(distinct b), '{}'::text[]) into v_want
    from unnest(coalesce(p_book_ids, '{}'::text[])) as b
   where b is not null and btrim(b) <> ''
     and exists (select 1 from public.curriculum_books cb where cb.id = b);

  -- اللي هيتشال
  select coalesce(array_agg(cb.book_id), '{}'::text[]) into v_removed
    from public.class_books cb
   where cb.class_id = p_class_id
     and not (cb.book_id = any (v_want));

  -- اللي هيتضاف
  select coalesce(array_agg(w), '{}'::text[]) into v_added
    from unnest(v_want) as w
   where not exists (
     select 1 from public.class_books cb
      where cb.class_id = p_class_id and cb.book_id = w
   );

  delete from public.class_books cb
   where cb.class_id = p_class_id
     and not (cb.book_id = any (v_want));

  insert into public.class_books (class_id, book_id, added_by)
  select p_class_id, w, coalesce(v_uid, v_class.teacher_id)
    from unnest(v_added) as w
  on conflict (class_id, book_id) do nothing;

  return jsonb_build_object(
    'ok', true,
    'class_id', p_class_id,
    'books', v_want,
    'added', v_added,
    'removed', v_removed
  );
end $$;

revoke all on function public.teacher_class_books_set(uuid, text[], text) from public, anon;
grant execute on function public.teacher_class_books_set(uuid, text[], text) to anon, authenticated;

-- ---------------------------------------------------------------- ٣) الإدارة
create or replace function public.admin_class_books_set(p_class_id uuid, p_book_ids text[])
returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'not_signed_in' using errcode = '28000';
  end if;
  if not exists (select 1 from public.admins a where a.user_id = v_uid) then
    raise exception 'not_admin' using errcode = '42501';
  end if;
  return public.teacher_class_books_set(p_class_id, p_book_ids, null);
end $$;

revoke all on function public.admin_class_books_set(uuid, text[]) from public, anon;
grant execute on function public.admin_class_books_set(uuid, text[]) to authenticated;

-- ---------------------------------------------------------------- ٤) قراءة كتب فصل
create or replace function public.class_books_list(p_class_id uuid)
returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  v_uid uuid := auth.uid();
  v_out jsonb;
begin
  if p_class_id is null then
    raise exception 'missing_class' using errcode = '22023';
  end if;
  if v_uid is not null and not (
       exists (select 1 from public.admins a where a.user_id = v_uid)
    or exists (select 1 from public.teachers t
                where t.user_id = v_uid and t.disabled = false and t.deleted_at is null
                  and t.user_id = (select c.teacher_id from public.classes c where c.id = p_class_id))
  ) then
    raise exception 'not_allowed' using errcode = '42501';
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
           'book_id', cb.book_id,
           'name', coalesce(b.name, cb.book_id),
           'tab_id', b.tab_id
         ) order by b.tab_id, cb.book_id), '[]'::jsonb)
    into v_out
    from public.class_books cb
    left join public.curriculum_books b on b.id = cb.book_id
   where cb.class_id = p_class_id;

  return jsonb_build_object('ok', true, 'class_id', p_class_id, 'books', v_out);
end $$;

revoke all on function public.class_books_list(uuid) from public, anon;
grant execute on function public.class_books_list(uuid) to anon, authenticated;

-- ---------------------------------------------------------------- ٥) الطالب: كتب فصله
-- بيرجّع الكتب + وثائقها، عشان اللعبة تفتحها على طول.
create or replace function public.student_class_books(p_token text)
returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare
  st     public.students;
  v_out  jsonb;
begin
  st := public.auth_student(p_token);
  if st.id is null then
    raise exception 'bad_token' using errcode = '28000';
  end if;
  if st.deleted_at is not null then
    raise exception 'student_inactive' using errcode = '42501';
  end if;

  if st.class_id is null then
    return jsonb_build_object('ok', true, 'class_id', null, 'books', '[]'::jsonb, 'docs', '[]'::jsonb);
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
           'book_id', cb.book_id,
           'name', coalesce(b.name, cb.book_id),
           'tab_id', b.tab_id,
           'docs', coalesce((
             select jsonb_agg(d.doc_id order by d.position, d.doc_id)
               from public.curriculum_book_docs d
               join public.docs dc on dc.slug = d.doc_id and dc.deleted_at is null
              where d.book_id = cb.book_id
           ), '[]'::jsonb)
         ) order by b.tab_id, cb.book_id), '[]'::jsonb)
    into v_out
    from public.class_books cb
    left join public.curriculum_books b on b.id = cb.book_id
   where cb.class_id = st.class_id;

  return jsonb_build_object(
    'ok', true,
    'class_id', st.class_id,
    'books', v_out,
    'docs', coalesce((
      select jsonb_agg(distinct d.doc_id)
        from public.class_books cb
        join public.curriculum_book_docs d on d.book_id = cb.book_id
        join public.docs dc on dc.slug = d.doc_id and dc.deleted_at is null
       where cb.class_id = st.class_id
    ), '[]'::jsonb)
  );
end $$;

revoke all on function public.student_class_books(text) from public;
grant execute on function public.student_class_books(text) to anon, authenticated;

notify pgrst, 'reload schema';

commit;
