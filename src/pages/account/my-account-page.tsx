import { LogOut } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { PageHeader } from '../../components/page-header';
import { TextField } from '../../components/text-field';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { currentUserSessions, type SessionRecord } from '../../lib/mock-data';
import { useDemo } from '../../app/theme/demo-context';
import { ChangePasswordCard } from './change-password-card';

// OFC-31 My account
export function MyAccountPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const { user } = useDemo();
  const [profile, setProfile] = useState({ name: user.name, email: `${user.name.toLowerCase().replace(' ', '.')}@ikengaguard.ng`, phone: '+234 802 555 0147' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [sessions, setSessions] = useState<SessionRecord[]>(currentUserSessions);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setTimeout(() => {
      setSavingProfile(false);
      toast.success('Profile updated');
    }, 400);
  };

  const columns: DataTableColumn<SessionRecord>[] = [
    { key: 'device', header: 'Device', render: (row) => <span className="text-text">{row.device}{row.current && <span className="ml-2 rounded-badge bg-tone-active-tint px-1.5 py-0.5 text-caption font-medium text-tone-active-fg">This device</span>}</span> },
    { key: 'browser', header: 'Browser', render: (row) => row.browser },
    { key: 'city', header: 'City', render: (row) => row.city },
    { key: 'lastActive', header: 'Last active', mono: true, render: (row) => formatDateTime(row.lastActive) },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) =>
        row.current ? null : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSessions((prev) => prev.filter((s) => s.id !== row.id));
              toast.info(`Signed out ${row.device}`);
            }}
          >
            Sign out
          </Button>
        ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'My account' }]}
        title="My account"
        actions={
          <Button variant="secondary" onClick={() => navigate('/sign-in')}>
            <LogOut size={16} aria-hidden="true" />
            Sign out
          </Button>
        }
      />

      <div className="flex flex-col gap-6">
        <section className="rounded-card border border-border bg-surface p-5">
          <h2 className="text-title-2 font-semibold text-text">Profile</h2>
          <form className="mt-4 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={handleSaveProfile}>
            <TextField label="Name" value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} />
            <TextField label="Role" value={user.role} disabled />
            <TextField label="Email" type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
            <TextField label="Phone" value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} />
            <Button type="submit" loading={savingProfile} className="self-start sm:col-span-2">
              Save profile
            </Button>
          </form>
        </section>

        <ChangePasswordCard />

        <section className="rounded-card border border-border bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-title-2 font-semibold text-text">Sessions</h2>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                setSessions((prev) => prev.filter((s) => s.current));
                toast.success('Signed out of all other devices');
              }}
            >
              Sign out everywhere
            </Button>
          </div>
          <DataTable columns={columns} rows={sessions} getRowId={(r) => r.id} shownCount={sessions.length} totalCount={sessions.length} emptyTitle="No other sessions" />
        </section>
      </div>
    </div>
  );
}
