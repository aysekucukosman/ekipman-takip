-- Ekipman Takip Sistemi — başlangıç şeması
-- Tek kullanıcılı kullanım: RLS politikaları sadece "giriş yapmış" kontrolü yapar.

create extension if not exists "pgcrypto";

create table equipment (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text,
  model text,
  serial_no text unique,
  location text,
  status text not null default 'active' check (status in ('active', 'passive')),
  additional_info text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table inspections (
  id uuid primary key default gen_random_uuid(),
  equipment_id uuid not null references equipment (id) on delete cascade,
  inspection_type text not null,
  company text not null,
  result text not null,
  notes text,
  inspection_date date not null default current_date,
  next_inspection_date date,
  created_at timestamptz not null default now()
);

create table maintenance_records (
  id uuid primary key default gen_random_uuid(),
  equipment_id uuid not null references equipment (id) on delete cascade,
  work_done text not null,
  technician text not null,
  cost numeric,
  notes text,
  maintenance_date date not null default current_date,
  created_at timestamptz not null default now()
);

create table parts_records (
  id uuid primary key default gen_random_uuid(),
  equipment_id uuid not null references equipment (id) on delete cascade,
  part_name text not null,
  supplier text,
  notes text,
  change_date date,
  next_change_date date,
  created_at timestamptz not null default now()
);

create index inspections_equipment_id_idx on inspections (equipment_id);
create index maintenance_records_equipment_id_idx on maintenance_records (equipment_id);
create index parts_records_equipment_id_idx on parts_records (equipment_id);

-- updated_at otomatik güncelleme
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger equipment_set_updated_at
  before update on equipment
  for each row
  execute function set_updated_at();

-- Row Level Security: sadece giriş yapmış kullanıcı erişebilir (tek kullanıcılı uygulama)
alter table equipment enable row level security;
alter table inspections enable row level security;
alter table maintenance_records enable row level security;
alter table parts_records enable row level security;

create policy "equipment_authenticated_all" on equipment
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "inspections_authenticated_all" on inspections
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "maintenance_records_authenticated_all" on maintenance_records
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "parts_records_authenticated_all" on parts_records
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
