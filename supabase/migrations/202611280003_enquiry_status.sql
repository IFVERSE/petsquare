alter table public.vendor_messages
  add column if not exists preferred_date date,
  add column if not exists requested_service text check (char_length(requested_service) between 1 and 120),
  add column if not exists enquiry_status text not null default 'submitted'
    check (enquiry_status in ('submitted','under_review','accepted','confirmed','completed','cancelled'));

create or replace function public.guard_enquiry_status()
returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if new.enquiry_status <> 'submitted' then
      raise exception 'A new enquiry must start as submitted';
    end if;
    return new;
  end if;
  if (new.id, new.vendor_id, new.sender_id, new.message, new.reply_email, new.preferred_date, new.requested_service, new.created_at)
     is distinct from
     (old.id, old.vendor_id, old.sender_id, old.message, old.reply_email, old.preferred_date, old.requested_service, old.created_at) then
    raise exception 'Enquiry submission details are immutable';
  end if;
  if new.enquiry_status = old.enquiry_status then return new; end if;
  if (old.enquiry_status, new.enquiry_status) not in (
    ('submitted','under_review'), ('submitted','cancelled'),
    ('under_review','accepted'), ('under_review','cancelled'),
    ('accepted','confirmed'), ('accepted','cancelled'),
    ('confirmed','completed'), ('confirmed','cancelled')
  ) then
    raise exception 'Invalid enquiry status transition';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_enquiry_status on public.vendor_messages;
create trigger guard_enquiry_status before insert or update on public.vendor_messages
for each row execute function public.guard_enquiry_status();
