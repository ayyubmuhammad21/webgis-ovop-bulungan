-- 1. Aktifkan ekstensi UUID
create extension if not exists "pgcrypto";

-- 2. Fungsi helper keamanan: memeriksa role admin pada JWT app_metadata
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

-- 3. Tabel Potensi Desa
create table if not exists public.potensi_desa (
  id uuid primary key default gen_random_uuid(),
  no text default '',
  koridor text not null check (koridor in ('Perkotaan', 'Utara', 'Pesisir', 'Selatan', 'Barat')),
  kecamatan text not null,
  desa_kelur text not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  potensi_ut text not null,
  potensi_pe text default '',
  potensi__1 text default '',
  potensi__2 text default '',
  potensi__3 text default '',
  jml_segar integer not null default 0 check (jml_segar >= 0),
  jml_olahan integer not null default 0 check (jml_olahan >= 0),
  jml_non_pe integer not null default 0 check (jml_non_pe >= 0),
  total_pote integer generated always as (jml_segar + jml_olahan + jml_non_pe) stored,
  keterangan text default '',
  is_approx boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4. Tabel Lokasi UMKM
create table if not exists public.lokasi_umkm (
  id uuid primary key default gen_random_uuid(),
  kecamatan text not null,
  desa_kelur text not null,
  nama_usaha text not null,
  produk_ung text not null,
  alamat text default '',
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. Aktifkan Row Level Security (RLS)
alter table public.potensi_desa enable row level security;
alter table public.lokasi_umkm enable row level security;

-- 6. Policy Baca Publik (Read-Only untuk Pengunjung)
create policy "Public select potensi_desa"
  on public.potensi_desa for select
  to anon, authenticated
  using (true);

create policy "Public select lokasi_umkm"
  on public.lokasi_umkm for select
  to anon, authenticated
  using (true);

-- 7. Policy Tulis Khusus Admin Terverifikasi
create policy "Admin insert potensi_desa"
  on public.potensi_desa for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin update potensi_desa"
  on public.potensi_desa for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete potensi_desa"
  on public.potensi_desa for delete
  to authenticated
  using (public.is_admin());

create policy "Admin insert lokasi_umkm"
  on public.lokasi_umkm for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin update lokasi_umkm"
  on public.lokasi_umkm for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin delete lokasi_umkm"
  on public.lokasi_umkm for delete
  to authenticated
  using (public.is_admin());
