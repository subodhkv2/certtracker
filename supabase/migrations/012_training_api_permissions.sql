-- Expose training tables to the authenticated Supabase API roles.
-- Row-level security policies continue to enforce company and role boundaries.
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  training_courses,
  training_sessions,
  training_enrollments
TO authenticated;

GRANT ALL ON TABLE
  training_courses,
  training_sessions,
  training_enrollments
TO service_role;
