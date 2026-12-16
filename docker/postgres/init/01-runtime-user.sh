#!/bin/bash
set -e
psql -v ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname "$POSTGRES_DB" \
  --set=runtime_user="$RUNTIME_DB_USER" \
  --set=runtime_password="$RUNTIME_DB_PASSWORD" \
  --set=dbname="$POSTGRES_DB" \
  --set=postgres_user="$POSTGRES_USER" <<-'EOSQL'
CREATE USER :"runtime_user" WITH PASSWORD :'runtime_password';
GRANT CONNECT ON DATABASE :"dbname" TO :"runtime_user";
GRANT USAGE ON SCHEMA public TO :"runtime_user";
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO :"runtime_user";
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO :"runtime_user";
ALTER DEFAULT PRIVILEGES FOR USER :"postgres_user" IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO :"runtime_user";
ALTER DEFAULT PRIVILEGES FOR USER :"postgres_user" IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO :"runtime_user";
EOSQL
