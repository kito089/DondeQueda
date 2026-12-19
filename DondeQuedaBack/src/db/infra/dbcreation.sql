create database donde_queda; -- fuera

/*psql*/
create extension if not exists postgis;

create user donde_queda_migrator with password 'DQM_TB3458-k089';
create user donde_queda_app with password 'DQA_TB3458-k089';

grant connect on database donde_queda to donde_queda_migrator;
grant connect on database donde_queda to donde_queda_app;

grant usage, create on schema public to donde_queda_migrator;
grant usage on schema public to donde_queda_app;



alter default privileges for role donde_queda_migrator in schema public grant select, insert, update, delete on tables to donde_queda_app;

alter default privileges for role donde_queda_migrator in schema public grant usage on sequences to donde_queda_app;

alter default privileges for role donde_queda_migrator in schema public grant execute on routines to donde_queda_app; 