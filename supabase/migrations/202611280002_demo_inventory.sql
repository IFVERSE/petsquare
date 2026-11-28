create table if not exists public.demo_products (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  source_type text not null default 'demo' check (source_type = 'demo'),
  status text not null default 'demo' check (status in ('demo', 'hidden')),
  name text not null,
  brand text not null,
  description text not null,
  category text not null,
  species text[] not null,
  currency text not null default 'EUR' check (currency = 'EUR'),
  price numeric(10,2) not null check (price >= 0),
  original_price numeric(10,2) check (original_price > price),
  image_url text,
  availability text not null check (availability in ('in_stock', 'out_of_stock', 'unknown')),
  deal_ends_at timestamptz
);
alter table public.demo_products enable row level security;
revoke all on public.demo_products from anon, authenticated;
grant select, insert, update, delete on public.demo_products to service_role;
grant select, update (status) on public.demo_products to authenticated;

drop policy if exists "admin reads demo inventory" on public.demo_products;
create policy "admin reads demo inventory" on public.demo_products for select
using (public.has_admin_permission('deals.manage'));
drop policy if exists "admin toggles demo inventory" on public.demo_products;
create policy "admin toggles demo inventory" on public.demo_products for update
using (public.has_admin_permission('deals.manage'))
with check (public.has_admin_permission('deals.manage'));
