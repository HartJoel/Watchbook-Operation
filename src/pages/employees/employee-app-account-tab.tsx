import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { InlineAlert } from '../../components/inline-alert';
import { Select } from '../../components/select';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import type { AppRole, StaffRecord } from '../../lib/mock-data';

const roleOptions: { value: AppRole; label: string }[] = [
  { value: 'GUARD', label: 'Guard' },
  { value: 'SUPERVISOR', label: 'Supervisor' },
  { value: 'OPERATIONS_MANAGER', label: 'Operations manager' },
  { value: 'COMPANY_ADMIN', label: 'Company admin' },
];

function generateTempPassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const part = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `${part()}-${part()}`;
}

export interface EmployeeAppAccountTabProps {
  staff: StaffRecord;
}

// OFC-07 App account
export function EmployeeAppAccountTab({ staff }: EmployeeAppAccountTabProps) {
  const toast = useToast();
  const [account, setAccount] = useState(staff.appAccount);
  const [role, setRole] = useState<AppRole>(staff.appAccount.role);
  const [tempPassword, setTempPassword] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [freeingPhone, setFreeingPhone] = useState(false);
  const isOffice = staff.jobRole === 'OFFICE';

  const handleCreateOrReset = (isReset: boolean) => {
    const password = generateTempPassword();
    setTempPassword(password);
    setAccount((prev) => ({
      ...prev,
      status: 'ACTIVE',
      identifier: prev.identifier ?? (isOffice ? staff.email : `${staff.firstName}.${staff.lastName}`.toLowerCase()),
      registeredPhone: prev.registeredPhone ?? staff.phone,
    }));
    toast.success(isReset ? 'Password reset' : 'Login created');
  };

  const handleCopy = () => {
    if (!tempPassword) return;
    navigator.clipboard?.writeText(tempPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-5">
      {account.status === 'NOT_CREATED' ? (
        <InlineAlert tone="info" title="No app account yet" description="Create a login so this person can sign in to Watchbook." />
      ) : (
        <div className="grid grid-cols-2 gap-4 rounded-card border border-border bg-surface p-5 sm:grid-cols-3">
          <div>
            <p className="text-caption text-text-tertiary">{isOffice ? 'Email' : 'Username'}</p>
            <p className="font-mono text-body-sm text-text">{account.identifier ?? '--'}</p>
          </div>
          <div>
            <p className="text-caption text-text-tertiary">Status</p>
            <StatusBadge enumName="AppAccountStatus" value={account.status} />
          </div>
          <div>
            <p className="text-caption text-text-tertiary">Last sign-in</p>
            <p className="font-mono text-body-sm text-text">{account.lastSignIn ? formatDateTime(account.lastSignIn) : 'Never'}</p>
          </div>
          <div>
            <p className="text-caption text-text-tertiary">Registered phone</p>
            <p className="font-mono text-body-sm text-text">{account.registeredPhone ?? '--'}</p>
          </div>
          <div className="sm:col-span-2">
            <Select label="Role" value={role} onChange={(e) => setRole(e.target.value as AppRole)} options={roleOptions} />
          </div>
        </div>
      )}

      {tempPassword && (
        <div className="rounded-card border border-tone-warn-fg/40 bg-tone-warn-tint p-5">
          <p className="mb-2 text-label font-medium text-tone-warn-fg">One-time temporary password</p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-display font-semibold text-text">{tempPassword}</span>
            <Button variant="secondary" size="sm" onClick={handleCopy}>
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
          <p className="mt-3 text-body-sm text-text-secondary">Shown once. Write it on a slip for the guard. They must change it at first sign-in.</p>
        </div>
      )}

      <div className="flex gap-2">
        {account.status === 'NOT_CREATED' ? (
          <Button onClick={() => handleCreateOrReset(false)}>Create login</Button>
        ) : (
          <>
            <Button variant="secondary" onClick={() => handleCreateOrReset(true)}>
              Reset password
            </Button>
            <Button variant="secondary" onClick={() => setFreeingPhone(true)} disabled={!account.registeredPhone}>
              Free this phone
            </Button>
          </>
        )}
      </div>

      <ConfirmDialog
        open={freeingPhone}
        onClose={() => setFreeingPhone(false)}
        onConfirm={() => {
          setAccount((prev) => ({ ...prev, registeredPhone: undefined }));
          toast.success('Phone freed. They can sign in on a new device.');
          setFreeingPhone(false);
        }}
        title="Free this phone?"
        description="They'll be signed out of their current device and can register a new one next time they sign in."
        confirmLabel="Free this phone"
      />
    </div>
  );
}
