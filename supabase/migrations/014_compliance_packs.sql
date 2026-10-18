-- Migration 014: Industry Compliance Packs
-- One-click compliance templates: a pack bundles the cert types an industry
-- requires, so a new company can go from signup to "fully tracked" in 2 minutes.

-- ============================================
-- COMPLIANCE PACKS (reference data)
-- ============================================
CREATE TABLE IF NOT EXISTS compliance_packs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  industry TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS compliance_pack_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pack_id UUID NOT NULL REFERENCES compliance_packs(id) ON DELETE CASCADE,
  cert_type_id UUID NOT NULL REFERENCES cert_types(id) ON DELETE CASCADE,
  is_required BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  UNIQUE(pack_id, cert_type_id)
);

-- Tracks which packs a company has applied (for onboarding progress + UX)
CREATE TABLE IF NOT EXISTS company_packs (
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  pack_id UUID NOT NULL REFERENCES compliance_packs(id) ON DELETE CASCADE,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (company_id, pack_id)
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE compliance_packs ENABLE ROW LEVEL SECURITY;
ALTER TABLE compliance_pack_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_packs ENABLE ROW LEVEL SECURITY;

-- Packs are public reference data: any signed-in user can read them
CREATE POLICY "Anyone can read compliance packs"
  ON compliance_packs FOR SELECT USING (true);

CREATE POLICY "Anyone can read compliance pack items"
  ON compliance_pack_items FOR SELECT USING (true);

-- Company packs are scoped to the user's company
CREATE POLICY "Users can view own company packs"
  ON company_packs FOR SELECT
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can apply packs to own company"
  ON company_packs FOR INSERT
  WITH CHECK (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can remove packs from own company"
  ON company_packs FOR DELETE
  USING (company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================
-- SEED PACKS
-- ============================================
INSERT INTO compliance_packs (industry, slug, name, description) VALUES
  ('trucking', 'dot-trucking', 'DOT Trucking Compliance Pack',
   'Everything a US trucking company needs to stay DOT/FMCSA compliant: CDL, medical cards, HAZMAT, drug testing and more.'),
  ('construction', 'osha-construction', 'OSHA Construction Compliance Pack',
   'Core OSHA-required training and certifications for construction crews: OSHA 10/30, fall protection, forklift, first aid and more.'),
  ('healthcare', 'healthcare-compliance', 'Healthcare Compliance Pack',
   'Licenses and certifications healthcare facilities must track: nursing licenses, BLS/ACLS, HIPAA training, DEA registration and more.'),
  ('food_service', 'food-service-compliance', 'Food Service Compliance Pack',
   'Food handler permits, manager certification and allergen training for restaurants and food businesses.')
ON CONFLICT (slug) DO NOTHING;

-- Link pack items to cert_types by name (cert_types seeded in 001)
INSERT INTO compliance_pack_items (pack_id, cert_type_id, is_required, sort_order, notes)
SELECT p.id, ct.id, true, ROW_NUMBER() OVER (ORDER BY ct.name), NULL
FROM compliance_packs p
JOIN cert_types ct ON ct.industry = p.industry
WHERE p.slug IN ('dot-trucking', 'osha-construction', 'healthcare-compliance', 'food-service-compliance')
ON CONFLICT (pack_id, cert_type_id) DO NOTHING;

-- Mark a few items as recommended (not strictly required) for nuance
UPDATE compliance_pack_items SET is_required = false, notes = 'Recommended — required only for specific operations'
WHERE cert_type_id IN (
  SELECT id FROM cert_types WHERE name IN ('HAZMAT Endorsement', 'TWIC Card', 'Crane Operator Certification', 'DEA Registration')
);
