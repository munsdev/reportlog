import { createFileRoute } from '@tanstack/react-router';
import { StaffOnly } from '../../../features/identity/StaffOnly.tsx';
import { OwnerQueuePage } from '../../../features/journalists/OwnerQueue.tsx';

// The owner, administrators and Access Managers, as the server's scope (decision 80).
export const Route = createFileRoute('/(staff)/access/journalists')({
  component: () => (
    <StaffOnly needs={['admin', 'access_manager']}>
      <OwnerQueuePage />
    </StaffOnly>
  ),
});
