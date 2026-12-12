import { Download, RotateCcw, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/button';
import { DateRangePicker, type DateRange } from '../../components/date-range-picker';
import { PageHeader } from '../../components/page-header';
import { useToast } from '../../components/toast';
import { cn } from '../../lib/cn';
import { formatDateTime } from '../../lib/format';
import {
  alerts,
  attendanceRateByWeek,
  clients,
  exportJobs as exportJobsSeed,
  handovers,
  incidentsByCategory,
  inspectionRecords,
  patrolComplianceBySite,
  reportTypes,
  routineReportSlots,
  sites,
  type ExportJob,
  type ReportType,
} from '../../lib/mock-data';
import { MiniBarChart, MiniHorizontalBarChart, MiniLineChart } from '../dashboard/mini-charts';
import { PublishToClientModal } from './publish-to-client-modal';

function ReportPreview({ reportType }: { reportType: ReportType }) {
  switch (reportType) {
    case 'ATTENDANCE':
      return <MiniLineChart points={attendanceRateByWeek} />;
    case 'PATROL_COMPLIANCE':
      return <MiniHorizontalBarChart points={patrolComplianceBySite} />;
    case 'INCIDENTS':
      return <MiniBarChart points={incidentsByCategory} />;
    case 'INSPECTIONS':
      return (
        <ul className="flex flex-col gap-1.5 text-body-sm">
          {inspectionRecords.map((i) => (
            <li key={i.id} className="flex justify-between border-b border-border py-1.5 last:border-b-0">
              <span className="text-text">{sites.find((s) => s.id === i.siteId)?.name}</span>
              <span className="font-mono text-text-secondary">{i.score}%</span>
            </li>
          ))}
        </ul>
      );
    case 'HANDOVERS':
      return (
        <ul className="flex flex-col gap-1.5 text-body-sm">
          {handovers.map((h) => (
            <li key={h.id} className="flex justify-between border-b border-border py-1.5 last:border-b-0">
              <span className="text-text">{sites.find((s) => s.id === h.siteId)?.name}</span>
              <span className="text-text-secondary">{h.status}</span>
            </li>
          ))}
        </ul>
      );
    case 'ROUTINE_ACTIVITY':
      return (
        <ul className="flex flex-col gap-1.5 text-body-sm">
          {routineReportSlots.map((r) => (
            <li key={r.id} className="flex justify-between border-b border-border py-1.5 last:border-b-0">
              <span className="text-text">{r.site}</span>
              <span className="text-text-secondary">{r.report ? r.report.category : 'No report'}</span>
            </li>
          ))}
        </ul>
      );
    case 'ALERTS':
      return (
        <ul className="flex flex-col gap-1.5 text-body-sm">
          {alerts.map((a) => (
            <li key={a.id} className="flex justify-between border-b border-border py-1.5 last:border-b-0">
              <span className="text-text">{a.title}</span>
              <span className="text-text-secondary">{a.status}</span>
            </li>
          ))}
        </ul>
      );
  }
}

const statusLabel: Record<ExportJob['status'], string> = { GENERATING: 'Generating', READY: 'Ready', FAILED: 'Failed' };

// OFC-28 Reports hub
export function ReportsPage() {
  const toast = useToast();
  const [selected, setSelected] = useState<ReportType>('ATTENDANCE');
  const [range, setRange] = useState<DateRange>({});
  const [clientFilter, setClientFilter] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [jobs, setJobs] = useState<ExportJob[]>(exportJobsSeed);
  const [publishOpen, setPublishOpen] = useState(false);

  const startExport = (format: ExportJob['format']) => {
    const id = `exp-${Date.now()}`;
    setJobs((prev) => [{ id, reportType: selected, format, status: 'GENERATING', progress: 20, createdAt: new Date().toISOString(), createdBy: 'Funmi Bakare' }, ...prev]);
    setTimeout(() => {
      setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'READY', progress: 100 } : j)));
      toast.success('Export ready');
    }, 1500);
  };

  const retryJob = (id: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'GENERATING', progress: 10 } : j)));
    setTimeout(() => setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'READY', progress: 100 } : j))), 1200);
  };

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Reports' }]} title="Reports" description="Export and publish the records your clients ask for." />

      <div className="flex gap-6">
        <nav className="w-52 shrink-0">
          <ul className="flex flex-col gap-1">
            {reportTypes.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => setSelected(r.id)}
                  className={cn('block w-full rounded-card px-3 py-2 text-left text-body-sm', selected === r.id ? 'bg-surface-sunken font-medium text-primary' : 'text-text-secondary hover:bg-surface-sunken')}
                >
                  {r.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 flex-1 space-y-6">
          <div className="rounded-card border border-border bg-surface p-4">
            <div className="mb-4 flex flex-wrap items-end gap-2">
              <DateRangePicker label="Period" value={range} onChange={setRange} />
              <select value={clientFilter} onChange={(e) => setClientFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
                <option value="">All clients</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
                <option value="">All sites</option>
                {sites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <h2 className="mb-3 text-title-2 font-semibold text-text">{reportTypes.find((r) => r.id === selected)?.label}</h2>
            <ReportPreview reportType={selected} />

            <div className="mt-4 flex gap-2 border-t border-border pt-4">
              <Button variant="secondary" onClick={() => startExport('PDF')}>
                <Download size={14} aria-hidden="true" />
                Export PDF
              </Button>
              <Button variant="secondary" onClick={() => startExport('SPREADSHEET')}>
                <Download size={14} aria-hidden="true" />
                Export spreadsheet
              </Button>
              <Button onClick={() => setPublishOpen(true)}>
                <Share2 size={14} aria-hidden="true" />
                Publish to client
              </Button>
            </div>
          </div>

          <div className="rounded-card border border-border bg-surface p-4">
            <h3 className="mb-3 text-title-2 font-semibold text-text">Exports</h3>
            <ul className="flex flex-col gap-2">
              {jobs.map((job) => (
                <li key={job.id} className="flex items-center justify-between gap-3 rounded-card border border-border px-3 py-2 text-body-sm">
                  <div>
                    <p className="font-medium text-text">
                      {reportTypes.find((r) => r.id === job.reportType)?.label} &middot; {job.format === 'PDF' ? 'PDF' : 'Spreadsheet'}
                    </p>
                    <p className="font-mono text-caption text-text-tertiary">{formatDateTime(job.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {job.status === 'GENERATING' && (
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-sunken">
                        <div className="h-full bg-tone-active-fg transition-all" style={{ width: `${job.progress}%` }} />
                      </div>
                    )}
                    <span
                      className={cn(
                        'rounded-badge px-2 py-0.5 text-caption font-medium',
                        job.status === 'READY' && 'bg-tone-ok-tint text-tone-ok-fg',
                        job.status === 'GENERATING' && 'bg-tone-active-tint text-tone-active-fg',
                        job.status === 'FAILED' && 'bg-tone-critical-tint text-tone-critical-fg',
                      )}
                    >
                      {statusLabel[job.status]}
                    </span>
                    {job.status === 'READY' && (
                      <Button size="sm" variant="ghost" onClick={() => toast.info('Demo: this would download the file.')}>
                        Download
                      </Button>
                    )}
                    {job.status === 'FAILED' && (
                      <Button size="sm" variant="ghost" onClick={() => retryJob(job.id)}>
                        <RotateCcw size={13} aria-hidden="true" />
                        Retry
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <PublishToClientModal
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        onPublish={(clientId, siteIds) => {
          setPublishOpen(false);
          const clientName = clients.find((c) => c.id === clientId)?.name;
          toast.success(`Published to ${clientName} (${siteIds.length} site${siteIds.length === 1 ? '' : 's'})`);
        }}
      />
    </div>
  );
}
