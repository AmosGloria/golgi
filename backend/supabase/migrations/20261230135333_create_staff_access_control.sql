create table public.staff_profiles (
    id uuid primary key references auth.users(id)
        on delete restrict,
    full_name text not null
        check (length(trim(full_name)) > 0),
    avatar_url text,
    is_active boolean not null default false,
    created_at timestamptz not null default now()
);

create table public.roles (
    id uuid primary key default gen_random_uuid(),
    code text not null unique,
    name text not null,
    description text,
    created_at timestamptz not null default now()
);

create table public.permissions (
    id uuid primary key default gen_random_uuid(),
    code text not null unique,
    description text,
    created_at timestamptz not null default now()
);

create table public.staff_roles (
    staff_id uuid not null
        references public.staff_profiles(id)
        on delete cascade,

    role_id uuid not null
        references public.roles(id)
        on delete cascade,

    assigned_at timestamptz not null default now(),

    primary key (staff_id, role_id)
);

create index staff_roles_role_id_idx
on public.staff_roles(role_id);

create table public.role_permissions (
    role_id uuid not null
        references public.roles(id)
        on delete cascade,

    permission_id uuid not null
        references public.permissions(id)
        on delete cascade,

    primary key (role_id, permission_id)
);

create index role_permissions_permission_id_idx
on public.role_permissions(permission_id);

alter table public.staff_profiles enable row level security;
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.staff_roles enable row level security;
alter table public.role_permissions enable row level security;

revoke all on table
    public.staff_profiles,
    public.roles,
    public.permissions,
    public.staff_roles,
    public.role_permissions
from public, anon, authenticated;

grant select, insert, update, delete on table
    public.staff_profiles,
    public.roles,
    public.permissions,
    public.staff_roles,
    public.role_permissions
to service_role;

insert into public.roles (code, name, description)
values
(
    'golgi_super_admin',
    'Super Administrator',
    'Manages administrative access and system operations'
),
(
    'golgi_content_manager',
    'Content Manager',
    'Manages editorial and website content'
),
(
    'golgi_finance_officer',
    'Finance Officer',
    'Manages donation reporting and financial operations'
),
(
    'golgi_programme_officer',
    'Programme Officer',
    'Manages NGO programmes and volunteer operations'
);