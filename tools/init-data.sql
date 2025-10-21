INSERT INTO global_parameter(name, value) VALUES
    ('GENERAL_STATUS', 'OK');

INSERT INTO global_parameter(name, value, is_client_view) VALUES
    ('DISPLAY_NOTIFICATION_VALUE', 'test', true),
    ('DISPLAY_NOTIFICATION_CLASSNAME', 'is-info', true);

INSERT INTO global_parameter(name, value, is_client_view) VALUES
    ('MAX_DATES_FOR_EVENT', '60', true);
