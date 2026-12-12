import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DateRangePicker, type DateRange } from '../../components/date-range-picker';
import { KpiTile } from '../../components/kpi-tile';
import { PageHeader } from '../../components/page-header';
import {
  attendanceRateByWeek,
  clients,
  dashboardKpis,
  incidentsByCategory,
  lateCheckInsByDayOfWeek,
  patrolComplianceBySite,
  sites,
} from '../../lib/mock-data';
import { MiniBarChart, MiniHorizontalBarChart, MiniLineChart } from './mini-charts';

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-card border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-title-2 font-semibold text-text">{title}</h2>
        <Link to="/reports" className="text-body-sm text-link hover:underline">
          View full report
        </Link>
      </div>
      {children}
    </div>
  );
}

// OFC-02 Management dashboard
export function DashboardPage() {
  const [range, setRange] = useState<DateRange>({});
  const [siteFilter, setSiteFilter] = useState('');
  const [clientFilter, setClientFilter] = useState('');

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Live board', to: '/live-board' }, { label: 'Management dashboard' }]} title="Management dashboard" description="The last 30 days, unless you choose a different range." />

      <div className="mb-5 flex flex-wrap items-end gap-2">
        <DateRangePicker label="Period" value={range} onChange={setRange} />
        <select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
          <option value="">All sites</option>
          {sites.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select value={clientFilter} onChange={(e) => setClientFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
          <option value="">All clients</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
        <KpiTile label="Attendance rate" value={`${dashboardKpis.attendanceRate.value}%`} change={{ value: `${dashboardKpis.attendanceRate.changePts > 0 ? '+' : ''}${dashboardKpis.attendanceRate.changePts} pts`, direction: dashboardKpis.attendanceRate.changePts >= 0 ? 'up' : 'down', good: dashboardKpis.attendanceRate.good }} />
        <KpiTile label="Punctuality" value={`${dashboardKpis.punctuality.value}%`} change={{ value: `${dashboardKpis.punctuality.changePts > 0 ? '+' : ''}${dashboardKpis.punctuality.changePts} pts`, direction: dashboardKpis.punctuality.changePts >= 0 ? 'up' : 'down', good: dashboardKpis.punctuality.good }} />
        <KpiTile label="Patrol compliance" value={`${dashboardKpis.patrolCompliance.value}%`} change={{ value: `${dashboardKpis.patrolCompliance.changePts > 0 ? '+' : ''}${dashboardKpis.patrolCompliance.changePts} pts`, direction: dashboardKpis.patrolCompliance.changePts >= 0 ? 'up' : 'down', good: dashboardKpis.patrolCompliance.good }} />
        <KpiTile label="Inspections on time" value={`${dashboardKpis.inspectionsOnTime.value}%`} change={{ value: `${dashboardKpis.inspectionsOnTime.changePts > 0 ? '+' : ''}${dashboardKpis.inspectionsOnTime.changePts} pts`, direction: dashboardKpis.inspectionsOnTime.changePts >= 0 ? 'up' : 'down', good: dashboardKpis.inspectionsOnTime.good }} />
        <KpiTile label="Incidents" value={String(dashboardKpis.incidentsCount.value)} change={{ value: `${dashboardKpis.incidentsCount.changePts > 0 ? '+' : ''}${dashboardKpis.incidentsCount.changePts}`, direction: dashboardKpis.incidentsCount.changePts >= 0 ? 'up' : 'down', good: dashboardKpis.incidentsCount.good }} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ChartCard title="Attendance rate by week">
          <MiniLineChart points={attendanceRateByWeek} />
        </ChartCard>
        <ChartCard title="Patrol compliance by site">
          <MiniHorizontalBarChart points={patrolComplianceBySite} />
        </ChartCard>
        <ChartCard title="Incidents by category">
          <MiniBarChart points={incidentsByCategory} />
        </ChartCard>
        <ChartCard title="Late check-ins by day of week">
          <MiniBarChart points={lateCheckInsByDayOfWeek} />
        </ChartCard>
      </div>
    </div>
  );
}
