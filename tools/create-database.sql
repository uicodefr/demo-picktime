/* On default db (create user and new db) */
CREATE USER picktime_admin WITH ENCRYPTED PASSWORD 'picktimepass';
CREATE DATABASE picktime_db OWNER picktime_admin;
