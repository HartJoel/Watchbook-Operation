import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../../components/avatar';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn, type SortState } from '../../components/data-table';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { sites, staffFullName, staffMembers, type JobRole, type StaffRecord } from '../../lib/mock-data';
import { EmployeeFormPanel } from './employee-form-panel';

const jobRoleLabel: Record<JobRole, string> = { GUARD: 'Guard', SUPERVISOR: 'Supervisor', OFFICE: 'Office' };

const columns: DataTableColumn<StaffRecord>[] = [
  {
    key: 'name',
    header: 'Name',
    sortable: true,
    render: (row) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={staffFullName(row)} size={24} />
        <span className="font-medium text-text">{staffFullName(row)}</span>
      </span>
    ),
  },
  { key: 'staffNumber', header: 'Staff no.', mono: true, render: (row) => row.staffNumber },
  { key: 'jobRole', header: 'Job role', render: (row) => jobRoleLabel[row.jobRole] },
  { key: 'site', header: 'Current site', render: (row) => row.site },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="EmploymentStatus" value={row.employmentStatus} /> },
  { key: 'appAccount', header: 'App account', render: (row) => <StatusBadge enumName="AppAccountStatus" value={row.appAccount.status} /> },
];

// OFC-04 Employees
export function EmployeesListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [sort, setSort] = useState<SortState>({ key: 'name', direction: 'asc' });
  const [addOpen, setAddOpen] = useState(false);

  const rows = useMemo(() => {
    let list = staffMembers.filter((s) => staffFullName(s).toLowerCase().includes(search.toLowerCase()) || s.staffNumber.toLowerCase().includes(search.toLowerCase()));
    if (roleFilter) list = list.filter((s) => s.jobRole === roleFilter);
    if (statusFilter) list = list.filter((s) => s.employmentStatus === statusFilter);
    if (siteFilter) list = list.filter((s) => s.site === siteFilter);
    list = [...list].sort((a, b) => (sort.direction === 'asc' ? 1 : -1) * staffFullName(a).localeCompare(staffFullName(b)));
    return list;
  }, [search, roleFilter, statusFilter, siteFilter, sort]);

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'People' }, { label: 'Employees' }]} title="Employees" description="Everyone on staff, their site and app access." actions={<Button onClick={() => setAddOpen(true)}>Add employee</Button>} />

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={(r) => navigate(`/employees/${r.id}`)}
        sort={sort}
        onSortChange={setSort}
        shownCount={rows.length}
        totalCount={rows.length}
        emptyTitle="No employees match"
        emptyDescription="Try a different search or clear a filter."
        filterBar={
          <>
            <div className="flex h-9 items-center gap-2 rounded-card border border-border-strong bg-surface px-2.5">
              <Search size={14} className="text-text-tertiary" aria-hidden="true" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name or staff no."
                className="w-40 bg-transparent text-body-sm text-text placeholder:text-text-tertiary outline-none"
              />
            </div>
            <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All roles</option>
              <option value="GUARD">Guard</option>
              <option value="SUPERVISOR">Supervisor</option>
              <option value="OFFICE">Office</option>
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
            <select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All sites</option>
              {sites.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </>
        }
      />

      <EmployeeFormPanel open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
