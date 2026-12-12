import { useEffect, useRef, useState } from 'react';
import { useBlocker } from 'react-router-dom';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { LastChangedNote } from '../../components/last-changed-note';
import { PageHeader } from '../../components/page-header';
import { PinRadiusMap } from '../../components/pin-radius-map';
import { Radio } from '../../components/radio';
import { Switch } from '../../components/switch';
import { TextField } from '../../components/text-field';
import { useToast } from '../../components/toast';
import { cn } from '../../lib/cn';
import { companySettings, demoUsers, lastChangedAt } from '../../lib/mock-data';

type CompanySettingsForm = typeof companySettings;

const sections = [
  { id: 'profile', label: 'Company profile' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'sites', label: 'Sites' },
  { id: 'patrols', label: 'Patrols' },
];

const checkInMethods: { value: CompanySettingsForm['attendance']['checkInMethod']; label: string; description: string }[] = [
  { value: 'QR_AND_LOCATION', label: 'QR and location', description: "Guards scan the site's QR code and confirm they're inside the site area." },
  { value: 'QR_ONLY', label: 'QR only', description: 'Guards scan the QR code. Location is not checked.' },
  { value: 'LOCATION_ONLY', label: 'Location only', description: 'Guards confirm their location. No QR code is needed.' },
];

function RadioCard({ selected, title, description, onSelect }: { selected: boolean; title: string; description: string; onSelect: () => void }) {
  return (
    <label className={cn('flex cursor-pointer items-start gap-3 rounded-card border p-3', selected ? 'border-primary bg-primary/10' : 'border-border hover:bg-surface-sunken')}>
      <Radio name="check-in-method" label="" aria-label={title} checked={selected} onChange={onSelect} className="mt-0.5" />
      <span>
        <span className="block text-body-sm font-medium text-text">{title}</span>
        <span className="block text-caption text-text-tertiary">{description}</span>
      </span>
    </label>
  );
}

function SectionCard({
  id,
  title,
  sectionRef,
  children,
}: {
  id: string;
  title: string;
  sectionRef: (el: HTMLElement | null) => void;
  children: React.ReactNode;
}) {
  return (
    <section id={id} ref={sectionRef} className="scroll-mt-6 rounded-card border border-border bg-surface p-5">
      <h2 className="text-title-2 font-semibold text-text">{title}</h2>
      <div className="mt-4 flex flex-col gap-5">{children}</div>
      <div className="mt-5 border-t border-border pt-3">
        <LastChangedNote name={demoUsers['Company admin'].name} date={lastChangedAt} />
      </div>
    </section>
  );
}

function RuleNote({ children }: { children: React.ReactNode }) {
  return <p className="text-caption text-text-tertiary">In the guard app: {children}</p>;
}

// OFC-29 Company settings
export function CompanySettingsPage() {
  const toast = useToast();
  const [form, setForm] = useState<CompanySettingsForm>(companySettings);
  const [initial, setInitial] = useState<CompanySettingsForm>(companySettings);
  const [activeSection, setActiveSection] = useState('profile');
  const [saving, setSaving] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const dirty = JSON.stringify(form) !== JSON.stringify(initial);

  const blocker = useBlocker(dirty);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-96px 0px -70% 0px' },
    );
    for (const section of sections) {
      const el = sectionRefs.current[section.id];
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const update = <K extends keyof CompanySettingsForm>(key: K, patch: Partial<CompanySettingsForm[K]>) => {
    setForm((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setInitial(form);
      toast.success('Settings saved');
    }, 400);
  };

  const handleDiscard = () => setForm(initial);

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Settings' }, { label: 'Company settings' }]} title="Company settings" description="Rules that apply across every site." />

      <div className="flex gap-8 pb-24">
        <nav className="sticky top-6 hidden h-fit w-48 shrink-0 flex-col gap-1 lg:flex" aria-label="Company settings sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={cn('rounded-card px-3 py-2 text-body-sm font-medium', activeSection === section.id ? 'bg-surface-sunken text-primary' : 'text-text-secondary hover:bg-surface-sunken hover:text-text')}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <SectionCard id="profile" title="Company profile" sectionRef={(el) => (sectionRefs.current.profile = el)}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField label="Company name" value={form.profile.name} onChange={(e) => update('profile', { name: e.target.value })} />
              <TextField label="RC number" mono value={form.profile.rcNumber} onChange={(e) => update('profile', { rcNumber: e.target.value })} />
              <TextField label="Address" className="sm:col-span-2" value={form.profile.address} onChange={(e) => update('profile', { address: e.target.value })} />
              <TextField label="Phone" value={form.profile.phone} onChange={(e) => update('profile', { phone: e.target.value })} />
              <TextField label="Email" type="email" value={form.profile.email} onChange={(e) => update('profile', { email: e.target.value })} />
              <TextField label="Time zone" value={form.profile.timeZone} disabled />
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-card bg-brand-ink text-body font-semibold text-white">IG</span>
              <p className="text-body-sm text-text-secondary">Logo preview, from the company's initials. Uploading a logo isn't available yet.</p>
            </div>
          </SectionCard>

          <SectionCard id="attendance" title="Attendance" sectionRef={(el) => (sectionRefs.current.attendance = el)}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <TextField
                  label="Late grace (minutes)"
                  type="number"
                  mono
                  value={form.attendance.lateGraceMinutes}
                  onChange={(e) => update('attendance', { lateGraceMinutes: Number(e.target.value) })}
                />
                <RuleNote>Guards who check in later than this after shift start are marked late.</RuleNote>
              </div>
              <div>
                <TextField
                  label="Check-out grace (minutes)"
                  type="number"
                  mono
                  value={form.attendance.checkOutGraceMinutes}
                  onChange={(e) => update('attendance', { checkOutGraceMinutes: Number(e.target.value) })}
                />
                <RuleNote>Check-outs after shift end within this window are not flagged as late.</RuleNote>
              </div>
            </div>

            <div>
              <p className="mb-2 text-label font-medium text-text">Check-in method</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {checkInMethods.map((method) => (
                  <RadioCard
                    key={method.value}
                    title={method.label}
                    description={method.description}
                    selected={form.attendance.checkInMethod === method.value}
                    onSelect={() => update('attendance', { checkInMethod: method.value })}
                  />
                ))}
              </div>
              <RuleNote>Decides what a guard's phone must do to check in.</RuleNote>
            </div>

            <div>
              <p className="mb-2 text-label font-medium text-text">Outside site area</p>
              <div className="flex flex-col gap-2">
                <Radio
                  name="outside-site-area"
                  label="Reject -- the app blocks the check-in"
                  checked={form.attendance.outsideSiteArea === 'REJECT'}
                  onChange={() => update('attendance', { outsideSiteArea: 'REJECT' })}
                />
                <Radio
                  name="outside-site-area"
                  label="Accept and flag -- the check-in is saved but marked for review"
                  checked={form.attendance.outsideSiteArea === 'ACCEPT_AND_FLAG'}
                  onChange={() => update('attendance', { outsideSiteArea: 'ACCEPT_AND_FLAG' })}
                />
              </div>
              <RuleNote>Decides what happens when a guard checks in outside the site's radius.</RuleNote>
            </div>

            <div>
              <Switch
                label="Require QR for check-out"
                checked={form.attendance.requireQrForCheckOut}
                onChange={(checked) => update('attendance', { requireQrForCheckOut: checked })}
              />
              <RuleNote>Guards must scan a checkpoint again to check out, not just confirm their location.</RuleNote>
            </div>
          </SectionCard>

          <SectionCard id="sites" title="Sites" sectionRef={(el) => (sectionRefs.current.sites = el)}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="max-w-xs">
                <TextField
                  label="Default site radius (m)"
                  type="number"
                  mono
                  value={form.sites.defaultRadiusMeters}
                  onChange={(e) => update('sites', { defaultRadiusMeters: Number(e.target.value) })}
                />
                <RuleNote>Guards must be inside this circle to check in.</RuleNote>
              </div>
              <PinRadiusMap radiusMeters={form.sites.defaultRadiusMeters} height={140} className="w-full max-w-xs" />
            </div>
          </SectionCard>

          <SectionCard id="patrols" title="Patrols" sectionRef={(el) => (sectionRefs.current.patrols = el)}>
            <div>
              <Switch
                label="Count out-of-order scans, but flag them"
                checked={form.patrols.flagOutOfOrderScans}
                onChange={(checked) => update('patrols', { flagOutOfOrderScans: checked })}
              />
              <RuleNote>A checkpoint scanned out of order is still recorded, but flagged for review.</RuleNote>
            </div>
            <div className="max-w-xs">
              <TextField
                label="Grace after the round window (minutes)"
                type="number"
                mono
                value={form.patrols.graceAfterRoundWindowMinutes}
                onChange={(e) => update('patrols', { graceAfterRoundWindowMinutes: Number(e.target.value) })}
              />
              <RuleNote>A round started within this many minutes after its window still counts as on time.</RuleNote>
            </div>
          </SectionCard>
        </div>
      </div>

      {dirty && (
        <div className="fixed bottom-0 left-16 right-0 z-10 border-t border-border bg-surface px-6 py-3 lg:left-60">
          <div className="mx-auto flex max-w-[1600px] justify-end gap-2">
            <Button variant="secondary" onClick={handleDiscard}>
              Discard
            </Button>
            <Button onClick={handleSave} loading={saving}>
              Save changes
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={blocker.state === 'blocked'}
        onClose={() => blocker.state === 'blocked' && blocker.reset()}
        onConfirm={() => blocker.state === 'blocked' && blocker.proceed()}
        title="Discard unsaved changes?"
        description="You have unsaved changes to company settings. If you leave now, they'll be lost."
        confirmLabel="Discard and leave"
      />
    </div>
  );
}
