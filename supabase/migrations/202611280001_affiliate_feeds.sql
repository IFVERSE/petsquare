create table if not exists public.affiliate_feeds (
  merchant_id text primary key,
  products jsonb not null check (jsonb_typeof(products) = 'array'),
  synced_at timestamptz not null
);

alter table public.affiliate_feeds enable row level security;
revoke all on public.affiliate_feeds from anon, authenticated;
grant select, insert, update on public.affiliate_feeds to service_role;

alter table public.vendors add column if not exists service_city text;

create or replace function public.guard_vendor_review()
returns trigger language plpgsql set search_path = public as $$
begin
  if auth.uid() is null or public.has_admin_permission('vendors.manage') then
    return new;
  end if;
  if tg_op = 'INSERT' then
    if new.status is distinct from 'pending' or new.source is distinct from 'vendor_submitted'
       or new.last_verified is not null then
      raise exception 'New business listings require admin review';
    end if;
  elsif new.status is distinct from old.status or new.source is distinct from old.source
     or new.last_verified is distinct from old.last_verified then
    raise exception 'Only an admin can review business listings';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_vendor_review on public.vendors;
create trigger guard_vendor_review before insert or update on public.vendors
for each row execute function public.guard_vendor_review();

create or replace function public.publish_affiliate_feed(
  feed_merchant_id text, feed_products jsonb, feed_started_at timestamptz
)
returns void language sql set search_path = public as $$
  insert into public.affiliate_feeds as existing (merchant_id, products, synced_at)
  values (feed_merchant_id, feed_products, feed_started_at)
  on conflict (merchant_id) do update
  set products = excluded.products, synced_at = excluded.synced_at
  where existing.synced_at <= excluded.synced_at;
$$;

revoke execute on function public.publish_affiliate_feed(text, jsonb, timestamptz) from public, anon, authenticated;
grant execute on function public.publish_affiliate_feed(text, jsonb, timestamptz) to service_role;

alter table public.vendor_messages add column if not exists reply_email text;

drop policy if exists "sender sends message" on public.vendor_messages;
create policy "sender sends message" on public.vendor_messages for insert with check (
  auth.uid() = sender_id
  and char_length(btrim(message)) between 1 and 2000
  and (reply_email is null or char_length(reply_email) between 3 and 254)
  and exists (
    select 1 from public.vendors v
    join public.countries c on c.id = v.country_id
    where v.id = vendor_id and v.status = 'verified' and v.source = 'vendor_submitted'
      and v.category <> 'retailer' and c.code = 'AT'
  )
);
