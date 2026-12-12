import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../../components/button';
import { Combobox } from '../../components/combobox';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { InlineAlert } from '../../components/inline-alert';
import { Modal } from '../../components/modal';
import { PageHeader } from '../../components/page-header';
import { Select } from '../../components/select';
import { SeverityBadge } from '../../components/severity-badge';
import { StatusBadge } from '../../components/status-badge';
import { Switch } from '../../components/switch';
import { TextareaField } from '../../components/textarea-field';
import { Timeline } from '../../components/timeline';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { demoUsers, incidents, type IncidentHistoryEntry, type IncidentRecord } from '../../lib/mock-data';
import { SysErrorPage } from '../sys/sys-error-page';
import { categoryMeta } from './incident-category';

const statusOptions = [
  { value: 'SUBMITTED', label: 'Submitted' },
  { value: 'ACKNOWLEDGED', label: 'Acknowledged' },
  { value: 'UNDER_INVESTIGATION', label: 'Under investigation' },
  { value: 'RESOLVED', label: 'Resolved' },
  { value: 'CLOSED', label: 'Closed' },
];

const ownerOptions = Object.values(demoUsers).map((u) => ({ value: u.name, label: u.name }));

// OFC-26 Incident case page
export function IncidentCasePage() {
  const { id } = useParams();
  const toast = useToast();
  const seed = incidents.find((i) => i.id === id);

  const [incident, setIncident] = useState<IncidentRecord | null>(seed ?? null);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteInternal, setNoteInternal] = useState(true);
  const [statusModal, setStatusModal] = useState<'resolve' | 'close' | 'statusChange' | null>(null);
  const [pendingStatus, setPendingStatus] = useState('');

  if (!incident) return <SysErrorPage variant="not-found" />;

  const addHistory = (change: string, internal = false) => {
    const entry: IncidentHistoryEntry = { id: `h-${Date.now()}`, time: new Date().toISOString(), person: 'Funmi Bakare', change, internal };
    setIncident((prev) => (prev ? { ...prev, history: [...prev.history, entry] } : prev));
  };

  const meta = categoryMeta[incident.category];

  const handleAcknowledge = () => {
    setIncident((prev) => (prev ? { ...prev, status: 'ACKNOWLEDGED' } : prev));
    addHistory('Acknowledged the incident.');
    toast.success('Incident acknowledged');
  };

  const handleEscalate = () => {
    setIncident((prev) => (prev ? { ...prev, severity: prev.severity === 'CRITICAL' ? prev.severity : 'CRITICAL' } : prev));
    addHistory('Escalated the incident to critical.');
    toast.info('Incident escalated');
  };

  const submitNote = () => {
    addHistory(noteText, noteInternal);
    setNoteModalOpen(false);
    setNoteText('');
    toast.success('Note added');
  };

  const submitStatusChange = (note?: string) => {
    if (statusModal === 'resolve') {
      setIncident((prev) => (prev ? { ...prev, status: 'RESOLVED' } : prev));
      addHistory(`Resolved: ${note}`);
      toast.success('Incident resolved');
    } else if (statusModal === 'close') {
      setIncident((prev) => (prev ? { ...prev, status: 'CLOSED' } : prev));
      addHistory(`Closed: ${note}`);
      toast.success('Incident closed');
    } else if (statusModal === 'statusChange') {
      setIncident((prev) => (prev ? { ...prev, status: pendingStatus as IncidentRecord['status'] } : prev));
      addHistory(`Status changed to ${statusOptions.find((s) => s.value === pendingStatus)?.label}. ${note}`);
      toast.success('Status updated');
    }
    setStatusModal(null);
  };

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Operations' }, { label: 'Incidents', to: '/incidents' }, { label: incident.code }]}
        title={incident.title}
        description={`${incident.site} · ${incident.reportedBy} · ${formatDateTime(incident.time)}`}
        actions={
          <>
            <SeverityBadge value={incident.severity} />
            <StatusBadge enumName="IncidentStatus" value={incident.status} />
          </>
        }
      />
      <p className="mb-6 -mt-4 flex items-center gap-1.5 text-body-sm text-text-secondary">
        <meta.icon size={14} aria-hidden="true" />
        {meta.label}
        <span className="font-mono text-caption text-text-tertiary">{incident.code}</span>
      </p>

      <div className="flex gap-6">
        <div className="min-w-0 flex-1 space-y-6">
          <section className="rounded-card border border-border bg-surface p-5">
            <h2 className="mb-2 text-title-2 font-semibold text-text">What happened</h2>
            <p className="text-body-sm text-text">{incident.whatHappened}</p>
          </section>

          <section className="rounded-card border border-border bg-surface p-5">
            <h2 className="mb-2 text-title-2 font-semibold text-text">Witnesses</h2>
            {incident.witnesses.length === 0 ? <p className="text-body-sm text-text-tertiary">None recorded.</p> : <p className="text-body-sm text-text">{incident.witnesses.join(', ')}</p>}
          </section>

          <section className="rounded-card border border-border bg-surface p-5">
            <h2 className="mb-3 text-title-2 font-semibold text-text">Evidence</h2>
            {incident.evidence.length === 0 ? (
              <p className="text-body-sm text-text-tertiary">No evidence attached.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {incident.evidence.map((item) => (
                  <div key={item.id} className="overflow-hidden rounded-card border border-border">
                    <div className="flex aspect-video items-center justify-center bg-surface-sunken text-text-tertiary">No photo</div>
                    <div className="px-2 py-1.5 text-caption text-text-secondary">
                      <p className="font-mono">{formatDateTime(item.time)}</p>
                      <p>{item.who}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-card border border-border bg-surface p-5">
            <h2 className="mb-3 text-title-2 font-semibold text-text">History</h2>
            <Timeline entries={incident.history} />
          </section>
        </div>

        <div className="w-72 shrink-0 space-y-4">
          <div className="sticky top-6 flex flex-col gap-4">
            <div className="rounded-card border border-border bg-surface p-4">
              <Combobox
                label="Owner"
                placeholder="Assign an owner..."
                options={ownerOptions}
                value={incident.owner ?? ''}
                onChange={(value) => {
                  setIncident((prev) => (prev ? { ...prev, owner: value } : prev));
                  addHistory(`Assigned to ${value}.`);
                }}
              />
            </div>

            <div className="rounded-card border border-border bg-surface p-4">
              <Select
                label="Status"
                value={incident.status}
                onChange={(e) => {
                  setPendingStatus(e.target.value);
                  setStatusModal('statusChange');
                }}
                options={statusOptions}
              />
            </div>

            <div className="flex flex-col gap-2 rounded-card border border-border bg-surface p-4">
              <Button variant="secondary" onClick={handleAcknowledge} disabled={incident.status !== 'SUBMITTED'}>
                Acknowledge
              </Button>
              <Button variant="secondary" onClick={() => setNoteModalOpen(true)}>
                Add note
              </Button>
              <Button variant="secondary" onClick={() => toast.info('Demo: this would open the photo picker.')}>
                Add evidence
              </Button>
              <Button variant="secondary" onClick={handleEscalate}>
                Escalate
              </Button>
              <Button onClick={() => setStatusModal('resolve')} disabled={incident.status === 'RESOLVED' || incident.status === 'CLOSED'}>
                Resolve
              </Button>
              <Button variant="danger" onClick={() => setStatusModal('close')} disabled={incident.status === 'CLOSED'}>
                Close
              </Button>
            </div>

            <div className="rounded-card border border-border bg-surface p-4">
              <Switch
                label="Visible to client"
                checked={incident.visibleToClient}
                onChange={(checked) => setIncident((prev) => (prev ? { ...prev, visibleToClient: checked } : prev))}
              />
              <p className="mt-2 text-caption text-text-tertiary">The client sees the summary, status, shared photos and resolution. Internal notes are never shown.</p>
            </div>
          </div>
        </div>
      </div>

      <Modal open={noteModalOpen} onClose={() => setNoteModalOpen(false)} title="Add note" footer={<Button disabled={!noteText.trim()} onClick={submitNote}>Add note</Button>}>
        <div className="flex flex-col gap-4">
          <TextareaField label="Note" value={noteText} onChange={(e) => setNoteText(e.target.value)} />
          <Switch label="Internal note" checked={noteInternal} onChange={setNoteInternal} />
          {!noteInternal && <InlineAlert tone="warn" title="This note will be visible to the client if the incident is shared." />}
        </div>
      </Modal>

      <ConfirmDialog
        open={!!statusModal}
        onClose={() => setStatusModal(null)}
        onConfirm={(reason) => submitStatusChange(reason)}
        title={statusModal === 'resolve' ? 'Resolve this incident?' : statusModal === 'close' ? 'Close this incident?' : 'Change status?'}
        description={statusModal === 'resolve' ? 'Add a resolution note.' : statusModal === 'close' ? 'This incident will no longer appear in open filters.' : 'Add a note explaining the change.'}
        confirmLabel={statusModal === 'resolve' ? 'Resolve' : statusModal === 'close' ? 'Close incident' : 'Change status'}
        requireReason
        tone={statusModal === 'close' ? 'danger' : 'primary'}
      />
    </div>
  );
}
