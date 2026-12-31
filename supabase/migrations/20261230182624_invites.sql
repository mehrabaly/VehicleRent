create function public.can_invite(subject uuid) returns boolean language sql stable security definer set search_path='' as $$
select exists(select from vr.profiles where id=subject and access='Owner' and active)
$$;
revoke all on function public.can_invite(uuid) from public,anon,authenticated;
grant execute on function public.can_invite(uuid) to service_role;
