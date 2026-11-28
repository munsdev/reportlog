-- A journalist may also hold staff roles (decision 81, amends 70). The owner
-- asked for it: the people who run a site also want to read its desk. The
-- second factor still follows the staff role (identity/secondFactor.ts):
-- anyone holding one must prove it, journalist or not.
ALTER TABLE users DROP CONSTRAINT users_roles_journalist_alone;
