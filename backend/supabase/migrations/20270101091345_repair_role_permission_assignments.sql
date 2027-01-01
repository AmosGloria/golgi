DO $$
BEGIN
    -- Assign all existing permissions to the super administrator
    INSERT INTO public.role_permissions (
        role_id,
        permission_id
    )
    SELECT r.id, p.id
    FROM public.roles r
    CROSS JOIN public.permissions p
    WHERE r.code = 'golgi_super_admin'
    ON CONFLICT DO NOTHING;

    -- Assign permissions to other staff roles
    INSERT INTO public.role_permissions (
        role_id,
        permission_id
    )
    SELECT r.id, p.id
    FROM (
        VALUES
            ('golgi_content_manager', 'dashboard.read'),
            ('golgi_content_manager', 'posts.read'),
            ('golgi_content_manager', 'posts.create'),
            ('golgi_content_manager', 'posts.update'),
            ('golgi_content_manager', 'posts.publish'),
            ('golgi_content_manager', 'categories.manage'),
            ('golgi_content_manager', 'newsletter.manage'),

            ('golgi_finance_officer', 'dashboard.read'),
            ('golgi_finance_officer', 'donations.read'),
            ('golgi_finance_officer', 'donations.export'),

            ('golgi_programme_officer', 'dashboard.read'),
            ('golgi_programme_officer', 'programmes.manage'),
            ('golgi_programme_officer', 'campaigns.manage'),
            ('golgi_programme_officer', 'volunteers.manage'),
            ('golgi_programme_officer', 'contact.manage')

    ) AS assignments(role_code, permission_code)
    JOIN public.roles r
        ON r.code = assignments.role_code
    JOIN public.permissions p
        ON p.code = assignments.permission_code
    ON CONFLICT DO NOTHING;

    -- Verify the intended permission counts
    IF EXISTS (
        SELECT 1
        FROM (
            VALUES
                ('golgi_super_admin', 18),
                ('golgi_content_manager', 7),
                ('golgi_finance_officer', 3),
                ('golgi_programme_officer', 5)
        ) AS expected(role_code, permission_count)
        LEFT JOIN public.roles r
            ON r.code = expected.role_code
        LEFT JOIN public.role_permissions rp
            ON rp.role_id = r.id
        GROUP BY expected.role_code, expected.permission_count
        HAVING COUNT(rp.permission_id) <> expected.permission_count
    ) THEN
        RAISE EXCEPTION 'Role permission assignments are incomplete';
    END IF;
END $$;