import { createFileRoute } from '@tanstack/react-router';
import { StaffOnly } from '../../../features/identity/StaffOnly.tsx';
import { JournalistTabs } from '../../../features/journalists/OwnerQueue.tsx';
import { AgreementAdminPage } from '../../../features/platform/Agreement.tsx';

// Publishing is an administrator's call on the server, as for moderators,
// so the page asks for an administrator (the owner satisfies admin).
export const Route = createFileRoute('/(staff)/access/journalists_/agreement')({
  component: () => (
    <StaffOnly needs="admin">
      <AgreementAdminPage audience="journalist" tabs={<JournalistTabs />} />
    </StaffOnly>
  ),
});
