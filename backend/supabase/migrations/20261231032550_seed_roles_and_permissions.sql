insert into public.permissions (code, description)
values
    ('dashboard.read', 'Access the administrative dashboard'),

    ('staff.read', 'View staff profiles'),
    ('staff.manage', 'Manage staff accounts and role assignments'),
    ('roles.manage', 'Manage roles and permissions'),

    ('posts.read', 'View administrative blog records'),
    ('posts.create', 'Create blog posts'),
    ('posts.update', 'Edit existing blog posts'),
    ('posts.publish', 'Publish and unpublish blog posts'),
    ('posts.delete', 'Delete blog posts'),

    ('categories.manage', 'Manage blog categories and tags'),

    ('programmes.manage', 'Manage NGO programmes'),
    ('campaigns.manage', 'Manage fundraising campaigns'),

    ('donations.read', 'View donation records'),
    ('donations.export', 'Export donation reports'),

    ('volunteers.manage', 'Manage volunteer applications'),
    ('contact.manage', 'Manage contact messages'),
    ('newsletter.manage', 'Manage newsletter subscribers'),

    ('audit.read', 'View system audit logs')

on conflict (code) do nothing;

insert into public.role_permissions (
    role_id,
    permission_id
)
select
    r.id,
    p.id
from public.roles r
cross join public.permissions p
where r.code = 'golgi_super_admin'
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (
    role_id,
    permission_id
)
select
    r.id,
    p.id
from public.roles r
cross join public.permissions p
where r.code = 'golgi_content_manager'
and p.code in (
    'dashboard.read',
    'posts.read',
    'posts.create',
    'posts.update',
    'posts.publish',
    'categories.manage',
    'newsletter.manage'
)
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (
    role_id,
    permission_id
)
select
    r.id,
    p.id
from public.roles r
cross join public.permissions p
where r.code = 'golgi_finance_officer'
and p.code in (
    'dashboard.read',
    'donations.read',
    'donations.export'
)
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (
    role_id,
    permission_id
)
select
    r.id,
    p.id
from public.roles r
cross join public.permissions p
where r.code = 'golgi_programme_officer'
and p.code in (
    'dashboard.read',
    'programmes.manage',
    'campaigns.manage',
    'volunteers.manage',
    'contact.manage'
)
on conflict (role_id, permission_id) do nothing;