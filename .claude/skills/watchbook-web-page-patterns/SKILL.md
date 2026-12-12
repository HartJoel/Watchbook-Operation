---
name: "watchbook-web-page-patterns"
description: "Use when writing a Watchbook web page or feature module: code skeletons for feature api/queries/mocks, list page with DataTable and detail panel, form panel, hub page with tabs, mutations and KPI dashboards."
---

# Watchbook web page patterns

Code skeletons for the shapes most Office and Platform pages use. Follow `watchbook-web-architecture` for where files go. Check the real prop names in `packages/web-ui` before using a component; these skeletons show the shape, not the exact API.

Pick the pattern by page type:

| Page type | Pattern | Examples |
| --- | --- | --- |
| Register / list | List page + DetailPanel | Employees, Alerts, Attendance, Incidents, Companies |
| Create or edit a record | Form panel | Add employee, Add client, New schedule, New plan |
| One record with many parts | Hub page with tabs | Employee profile, Client detail, Site detail, Company detail |
| Complex editing | Full-page editor | Roster, Patrol route builder, Inspection template builder, Incident case page |
| Numbers | KPI + charts | Live board, Management dashboard, Platform dashboard |

## 1. Feature module

```ts
// features/employees/api.ts
import { api } from '@watchbook/api-client';
import type { EmployeeList, Employee, EmployeeInput, EmployeeFilters } from '@watchbook/contracts';

export const listEmployees = (f: EmployeeFilters & { cursor?: string }) =>
  api.get<EmployeeList>('/employees', { query: f });
export const getEmployee = (id: string) => api.get<Employee>(`/employees/${id}`);
export const updateEmployee = (id: string, body: EmployeeInput & { version: number }) =>
  api.patch<Employee>(`/employees/${id}`, body);
```

```ts
// features/employees/queries.ts
export const employeeKeys = {
  all: ['employees'] as const,
  list: (f: EmployeeFilters) => [...employeeKeys.all, 'list', f] as const,
  detail: (id: string) => [...employeeKeys.all, id] as const,
};

export const useEmployees = (f: EmployeeFilters) =>
  useInfiniteQuery({
    queryKey: employeeKeys.list(f),
    queryFn: ({ pageParam }) => listEmployees({ ...f, cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  });

export const useEmployee = (id?: string) =>
  useQuery({ queryKey: employeeKeys.detail(id!), queryFn: () => getEmployee(id!), enabled: !!id });

export const useUpdateEmployee = (id: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: EmployeeInput & { version: number }) => updateEmployee(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: employeeKeys.all }),
  });
};
```

```ts
// features/employees/mocks.ts
import { http, HttpResponse, delay } from 'msw';
import { fixtures } from '@watchbook/mocks';

let employees = [...fixtures.employees];

export const employeeHandlers = [
  http.get('/api/v1/employees', async ({ request }) => {
    await delay(300);
    const q = new URL(request.url).searchParams.get('search')?.toLowerCase() ?? '';
    const items = employees.filter((e) => e.fullName.toLowerCase().includes(q));
    return HttpResponse.json({ items: items.slice(0, 50), nextCursor: items.length > 50 ? '50' : null, total: items.length });
  }),
  http.patch('/api/v1/employees/:id', async ({ params, request }) => {
    await delay(300);
    const body = (await request.json()) as Partial<typeof employees[number]>;
    employees = employees.map((e) => (e.id === params.id ? { ...e, ...body, version: e.version + 1 } : e));
    return HttpResponse.json(employees.find((e) => e.id === params.id));
  }),
];
```

Scenario handling (`empty`, `error`, `slow`) lives once in `src/mocks/scenarios.ts`, which wraps every handler. Don't repeat it per feature.

## 2. List page + DetailPanel

```tsx
// OFC-04 Employees
export function EmployeesPage() {
  const [params, setParams] = useUrlState({ search: '', role: '', status: '', site: '', open: '' });
  const query = useEmployees(params);
  const rows = query.data?.pages.flatMap((p) => p.items) ?? [];
  const total = query.data?.pages[0]?.total ?? 0;

  return (
    <Page title="Employees" description="Everyone on staff, their site and app access."
      actions={<Button onClick={() => setParams({ open: 'new' })}>Add employee</Button>}>
      <FilterBar>
        <SearchField value={params.search} onChange={(v) => setParams({ search: v })} placeholder="Name or staff no." />
        <Select label="Role" value={params.role} options={roleOptions} onChange={(v) => setParams({ role: v })} />
      </FilterBar>
      <DataTable
        columns={employeeColumns}
        rows={rows}
        loading={query.isPending}
        error={query.error}
        empty={<EmptyState title="No employees yet" action={<Button onClick={() => setParams({ open: 'new' })}>Add employee</Button>} />}
        onRowClick={(r) => setParams({ open: r.id })}
        footer={<LoadMore shown={rows.length} total={total} onClick={() => query.fetchNextPage()} hasMore={query.hasNextPage} />}
      />
      <DetailPanel open={!!params.open} onClose={() => setParams({ open: '' })}>
        {params.open === 'new' ? <EmployeeForm /> : <EmployeeSummary id={params.open} />}
      </DetailPanel>
    </Page>
  );
}
```

Columns: status columns render `<StatusBadge enum="..." value={...} />` (colour + icon + word from status-map); IDs and times use the mono cell; dates go through `format.ts`.

## 3. Form panel

```tsx
export function EmployeeForm({ employee }: { employee?: Employee }) {
  const form = useForm<EmployeeInput>({ resolver: zodResolver(employeeInputSchema), defaultValues: toFormValues(employee) });
  const save = employee ? useUpdateEmployee(employee.id) : useCreateEmployee();
  useUnsavedChangesGuard(form.formState.isDirty);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await save.mutateAsync(employee ? { ...values, version: employee.version } : values);
      toast.success(employee ? 'Employee updated' : 'Employee added');
    } catch (e) {
      if (isConflict(e)) toast.error('Someone else changed this; reload to see their change.');
      else toast.error(errorMessage(e));
    }
  });

  return (
    <PanelForm onSubmit={onSubmit} footer={<Button type="submit" loading={save.isPending}>Save employee</Button>}>
      <FormSection title="Personal">
        <TextField label="First name" {...form.register('firstName')} error={form.formState.errors.firstName?.message} />
      </FormSection>
      <FormSection title="Employment">{/* ... */}</FormSection>
    </PanelForm>
  );
}
```

Labels sit above fields; the button label is a verb + object; dangerous actions use `ConfirmDialog` with a reason (and typed name in the platform).

## 4. Hub page with tabs

```tsx
// OFC-06 Employee profile
export function EmployeeProfilePage() {
  const { id } = useParams();
  const { data, isPending, error } = useEmployee(id);
  const [params, setParams] = useUrlState({ tab: 'overview' });
  if (isPending) return <PageSkeleton />;
  if (error) return <PageError error={error} />;

  return (
    <Page title={data.fullName} breadcrumbs={[{ label: 'Employees', to: '/employees' }, { label: data.fullName }]}
      meta={<><StatusBadge enum="EmployeeStatus" value={data.status} /><Mono>{data.staffNumber}</Mono></>}
      actions={<EmployeeActions employee={data} />}>
      <Tabs value={params.tab} onChange={(tab) => setParams({ tab })}
        items={[
          { value: 'overview', label: 'Overview', content: <EmployeeOverview employee={data} /> },
          { value: 'attendance', label: 'Attendance', content: <EmployeeAttendance id={data.id} /> },
          { value: 'account', label: 'App account', content: <AppAccountCard employee={data} /> },
          { value: 'history', label: 'History', content: <EmployeeHistory id={data.id} /> },
        ]} />
    </Page>
  );
}
```

The active tab lives in the URL; each tab loads its own data only when opened.

## 5. Record detail with evidence and history

Attendance, scans, inspections, incidents and handovers show proof in this order: summary header (status badges, who, when) -> `EvidencePanel` (photo, map pin with geofence result, time on device vs received, device) -> `Timeline` of every change (corrections append, never overwrite) -> actions in the sticky footer (primary first, the rest in a menu).

## 6. KPI and charts

```tsx
<KpiRow>
  <KpiTile label="Guards on duty" value="7 of 8" tone="warn" />
  <KpiTile label="Attendance rate" value="96.4%" change={{ value: '+1.2 pts', direction: 'up', good: true }} />
</KpiRow>
```

Charts: at most four per page, brand and status colours only, direct labels instead of legends where possible, and a "View full report" link to Reports. Live pages show "Updated 21:40 · refreshes every 30 s".

## 7. States every page needs

- Loading: static skeleton in the layout's shape.
- Empty: `EmptyState` with one sentence and the main action.
- Error: `PageError` with what failed and "Try again".
- Forbidden: SYS-02 "You don't have access to this page. Ask your company admin."
- Slow or offline data: keep showing the last data with "Updated 21:40".

Check each one with `?scenario=empty`, `?scenario=error` and `?scenario=slow` before calling a page done.
