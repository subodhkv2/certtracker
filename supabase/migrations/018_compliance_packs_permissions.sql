-- Migration 018: expose compliance-pack tables to the authenticated role.
--
-- BUG (found live 10 Nov 2026): the Compliance Packs page showed
-- "permission denied for table compliance_packs" and no pack cards loaded.
-- Root cause: migration 014 created the tables, enabled RLS and created
-- permissive SELECT policies, but never GRANTed table privileges to the
-- `authenticated` role. The /api/compliance-packs route queries with the
-- anon key + user session (lib/supabase/server.ts), so it runs as
-- `authenticated`. Postgres checks table-level privileges BEFORE RLS
-- policies: with no GRANT, the query fails with 42501 even though a
-- `USING (true)` SELECT policy exists. RLS policies keep enforcing the
-- company/role boundaries; this only adds the missing privilege layer.
--
-- Precedent: migration 012 did exactly this for the training tables
-- ("Expose training tables to the authenticated Supabase API roles").
--
-- Run this in Supabase (dashboard SQL editor) BEFORE re-testing the page.
-- GRANT is idempotent: safe to re-run if any of these already exist.

GRANT SELECT ON TABLE
  compliance_packs,
  compliance_pack_items,
  cert_types
TO authenticated;

GRANT SELECT, INSERT, DELETE ON TABLE
  company_packs
TO authenticated;

GRANT ALL ON TABLE
  compliance_packs,
  compliance_pack_items,
  company_packs
TO service_role;
