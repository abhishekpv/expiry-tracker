-- Initial foundation migration.
-- Add schema extensions and shared database helpers here.
-- Business tables and Row Level Security (RLS) policies will be added in subsequent migrations.

create extension if not exists "pgcrypto";
