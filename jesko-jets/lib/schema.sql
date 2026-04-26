-- ═══════════════════════════════════════════
-- AEROFLIX Complete Schema v2
-- Run this in Supabase SQL Editor
-- ═══════════════════════════════════════════

-- Drop old tables if they exist
drop table if exists passengers cascade;
drop table if exists bookings cascade;
drop table if exists flights cascade;
drop table if exists seats cascade;
drop table if exists profiles cascade;

-- 1. PROFILES TABLE
create table profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    new.email,
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture', '')
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. BOOKINGS TABLE
create table bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  pnr text unique not null,
  flight_number text not null,
  airline text not null,
  from_city text not null,
  to_city text not null,
  departure_time timestamptz not null,
  arrival_time timestamptz not null,
  cabin_class text default 'economy',
  total_price numeric not null,
  status text default 'upcoming' check (status in ('upcoming','completed','cancelled')),
  created_at timestamptz default now()
);

-- 3. PASSENGERS TABLE
create table passengers (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references bookings(id) on delete cascade not null,
  full_name text not null,
  age integer,
  gender text,
  seat_number text,
  meal_preference text default 'no_meal',
  extra_baggage boolean default false,
  created_at timestamptz default now()
);

-- 4. SEATS TABLE
create table seats (
  id uuid default gen_random_uuid() primary key,
  flight_number text not null,
  seat_number text not null,
  is_booked boolean default false,
  cabin_class text default 'economy' check (cabin_class in ('economy','business')),
  seat_type text check (seat_type in ('window','middle','aisle')),
  unique(flight_number, seat_number)
);

-- 5. FLIGHTS TABLE (for search results)
create table flights (
  id serial primary key,
  airline text not null,
  logo text not null,
  flight_number text not null,
  from_city text not null,
  from_code text not null,
  to_city text not null,
  to_code text not null,
  dep_time text not null,
  arr_time text not null,
  duration text not null,
  stops text not null default 'Non-stop',
  stop_code text,
  price integer not null,
  cabin_class text default 'economy',
  baggage text default '15kg + 7kg',
  refundable boolean default true,
  meal text default 'Add-on',
  created_at timestamptz default now()
);

-- ═══ SEED FLIGHT DATA ═══
insert into flights (airline, logo, flight_number, from_city, from_code, to_city, to_code, dep_time, arr_time, duration, stops, stop_code, price, cabin_class, baggage, refundable, meal) values
('IndiGo','6E','6E-2041','Delhi','DEL','Bengaluru','BLR','06:15','08:30','2h 15m','Non-stop',null,3299,'economy','15kg + 7kg',true,'₹250 add-on'),
('Air India','AI','AI-505','Delhi','DEL','Bengaluru','BLR','07:00','09:45','2h 45m','Non-stop',null,4100,'economy','25kg + 7kg',true,'Included'),
('Vistara','UK','UK-850','Delhi','DEL','Bengaluru','BLR','09:20','12:30','3h 10m','1 Stop','BOM',4800,'economy','20kg + 7kg',true,'Included'),
('SpiceJet','SG','SG-161','Delhi','DEL','Bengaluru','BLR','11:00','13:05','2h 05m','Non-stop',null,2999,'economy','15kg + 7kg',false,'₹250 add-on'),
('Akasa','QP','QP-1302','Delhi','DEL','Bengaluru','BLR','14:30','16:40','2h 10m','Non-stop',null,3100,'economy','15kg + 7kg',true,'₹200 add-on'),
('IndiGo','6E','6E-988','Delhi','DEL','Bengaluru','BLR','18:00','20:15','2h 15m','Non-stop',null,3450,'economy','15kg + 7kg',true,'₹250 add-on'),
('IndiGo','6E','6E-301','Delhi','DEL','Mumbai','BOM','05:30','07:40','2h 10m','Non-stop',null,2899,'economy','15kg + 7kg',true,'₹250 add-on'),
('Air India','AI','AI-680','Delhi','DEL','Mumbai','BOM','08:15','10:30','2h 15m','Non-stop',null,3800,'economy','25kg + 7kg',true,'Included'),
('Vistara','UK','UK-955','Delhi','DEL','Goa','GOI','10:00','12:30','2h 30m','Non-stop',null,4200,'economy','20kg + 7kg',true,'Included'),
('SpiceJet','SG','SG-402','Delhi','DEL','Chennai','MAA','07:45','10:30','2h 45m','Non-stop',null,3599,'economy','15kg + 7kg',false,'₹250 add-on'),
('IndiGo','6E','6E-510','Mumbai','BOM','Delhi','DEL','06:00','08:10','2h 10m','Non-stop',null,3199,'economy','15kg + 7kg',true,'₹250 add-on'),
('Air India','AI','AI-101','Delhi','DEL','Dubai','DXB','02:30','04:45','3h 45m','Non-stop',null,12500,'economy','30kg + 7kg',true,'Included'),
('IndiGo','6E','6E-1701','Delhi','DEL','Bangkok','BKK','23:55','05:25','4h 00m','Non-stop',null,9800,'economy','15kg + 7kg',true,'₹350 add-on'),
('Air India','AI','AI-173','Delhi','DEL','London','LHR','01:30','06:30','9h 30m','Non-stop',null,32000,'economy','30kg + 7kg',true,'Included'),
('Vistara','UK','UK-17','Delhi','DEL','Singapore','SIN','01:00','09:10','5h 40m','Non-stop',null,15500,'economy','25kg + 7kg',true,'Included');

-- ═══ FUNCTION: Auto-generate seats for a flight ═══
create or replace function generate_seats(p_flight_number text)
returns void as $$
declare
  row_num integer;
  seat_letter text;
  seat_type_val text;
  class_val text;
begin
  -- Check if seats already exist
  if exists (select 1 from seats where flight_number = p_flight_number limit 1) then
    return;
  end if;

  -- Business class: rows 1-4, seats A B   C D (2+2)
  for row_num in 1..4 loop
    foreach seat_letter in array array['A','B','C','D'] loop
      if seat_letter in ('A','D') then seat_type_val := 'window';
      elsif seat_letter in ('B','C') then seat_type_val := 'aisle';
      else seat_type_val := 'middle';
      end if;
      insert into seats (flight_number, seat_number, is_booked, cabin_class, seat_type)
      values (p_flight_number, row_num || seat_letter, false, 'business', seat_type_val);
    end loop;
  end loop;

  -- Economy class: rows 5-30, seats A B C   D E F (3+3)
  for row_num in 5..30 loop
    foreach seat_letter in array array['A','B','C','D','E','F'] loop
      if seat_letter in ('A','F') then seat_type_val := 'window';
      elsif seat_letter in ('C','D') then seat_type_val := 'aisle';
      else seat_type_val := 'middle';
      end if;
      insert into seats (flight_number, seat_number, is_booked, cabin_class, seat_type)
      values (p_flight_number, row_num || seat_letter, false, 'economy', seat_type_val);
    end loop;
  end loop;

  -- Randomly book some seats to look realistic
  update seats set is_booked = true
  where flight_number = p_flight_number
    and random() < 0.25;
end;
$$ language plpgsql;

-- Generate seats for all seeded flights
select generate_seats('6E-2041');
select generate_seats('AI-505');
select generate_seats('UK-850');
select generate_seats('SG-161');
select generate_seats('QP-1302');
select generate_seats('6E-988');
select generate_seats('6E-301');
select generate_seats('AI-680');
select generate_seats('UK-955');
select generate_seats('SG-402');
select generate_seats('6E-510');
select generate_seats('AI-101');
select generate_seats('6E-1701');
select generate_seats('AI-173');
select generate_seats('UK-17');

-- ═══ ROW LEVEL SECURITY ═══
alter table profiles enable row level security;
alter table bookings enable row level security;
alter table passengers enable row level security;
alter table seats enable row level security;
alter table flights enable row level security;

-- Profiles: users can read/update their own
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);

-- Bookings: users can only access their own
create policy "Users can view own bookings" on bookings for select using (auth.uid() = user_id);
create policy "Users can insert own bookings" on bookings for insert with check (auth.uid() = user_id);
create policy "Users can update own bookings" on bookings for update using (auth.uid() = user_id);

-- Passengers: access through their bookings
create policy "Users can view own passengers" on passengers for select
  using (booking_id in (select id from bookings where user_id = auth.uid()));
create policy "Users can insert passengers" on passengers for insert
  with check (booking_id in (select id from bookings where user_id = auth.uid()));

-- Seats: everyone can read, authenticated can update
create policy "Anyone can view seats" on seats for select using (true);
create policy "Authenticated users can update seats" on seats for update using (auth.role() = 'authenticated');
create policy "System can insert seats" on seats for insert with check (true);

-- Flights: everyone can read
create policy "Anyone can view flights" on flights for select using (true);
