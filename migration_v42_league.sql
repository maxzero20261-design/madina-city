-- migration_v42_league.sql — مدينة العلم
-- اللي اتنفّذ فعليًا على قاعدة الإنتاج: ٢٤ ديسمبر ٢٠٢٦
--
-- ملاحظة مهمة: migration_v41_plan_stage1.sql فضل **مسودة** ومااتنفّذش.
-- سبب استبعاد الفهرس الفريد على attempts(student_id, doc_id, question_id):
--   الطالب لازم يقدر يعيد المحاولة على نفس السؤال (سقف ١٢ محاولة)،
--   فالفهرس ده كان هيمنع المحاولات المشروعة. وكمان التكرار متمنع أصلًا
--   بفهرس attempts_student_id_client_id_key الفريد، وعدد الصفوف المكررة = ٠.
--
-- احتساب النقاط مرة واحدة لكل سؤال مضمون أصلًا من السيرفر:
--   student_econ_credit بيحوّل p_ref لـ ref_id = md5(student:kind:ref)
--   وبيدخل بـ on conflict (student_id, kind, ref_id) do nothing،
--   والفهرس xp_events_once_uq موجود فعلًا. فمفيش نقاط بتتكرر على نفس السؤال.
--
-- اللي اتنفّذ هنا: دالة الدوري الصغير (٣٠ لاعب بأسماء مستعارة) بدل الترتيب العام.

create or replace function public.class_league(p_token text, p_size int default 30)
returns jsonb language plpgsql stable security definer set search_path to 'public','pg_temp' as $f$
declare
  st public.students;
  v_n int := least(greatest(coalesce(p_size,30),5),30);
  v_top jsonb;
  v_me jsonb;
begin
  st := public.auth_student(p_token);
  if st.class_id is null then
    return jsonb_build_object('ok',true,'top','[]'::jsonb,'me',null);
  end if;
  with base as (
    select s.id,
           row_number() over (order by md5(s.id::text)) as alias_no,
           (select count(*) from public.mastery m where m.student_id=s.id and m.stamped) as mastered,
           (select count(*) from public.attempts a where a.student_id=s.id and a.ok) as correct
    from public.students s
    where s.class_id = st.class_id and s.deleted_at is null
  ), ranked as (
    select id, alias_no, mastered, correct,
           row_number() over (order by mastered desc, correct desc, alias_no) as rnk
    from base
  )
  select coalesce((select jsonb_agg(jsonb_build_object('rank',rnk,'alias','صيّاد '||alias_no,'mastered',mastered) order by rnk) from ranked where rnk<=v_n),'[]'::jsonb),
         (select jsonb_build_object('rank',rnk,'alias','صيّاد '||alias_no) from ranked where id=st.id)
  into v_top, v_me;
  return jsonb_build_object('ok',true,'size',v_n,'top',v_top,'me',v_me);
end $f$;

grant execute on function public.class_league(text,int) to anon, authenticated;
