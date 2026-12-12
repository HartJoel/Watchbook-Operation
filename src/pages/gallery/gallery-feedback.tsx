import { useState } from 'react';
import { Banner } from '../../components/banner';
import { Button } from '../../components/button';
import { CommandPalette } from '../../components/command-palette';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { InlineAlert } from '../../components/inline-alert';
import { Modal } from '../../components/modal';
import { useToast } from '../../components/toast';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-title-2 font-semibold text-text">{title}</h2>
      <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-4">{children}</div>
    </section>
  );
}

export function GalleryFeedback() {
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [plainConfirm, setPlainConfirm] = useState(false);
  const [reasonConfirm, setReasonConfirm] = useState(false);
  const [typedConfirm, setTypedConfirm] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="space-y-6">
      <Section title="Toast">
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => toast.success('Employee updated')}>
            Trigger success toast
          </Button>
          <Button variant="secondary" onClick={() => toast.error("Someone else changed this; reload to see their change.")}>
            Trigger error toast
          </Button>
          <Button variant="secondary" onClick={() => toast.info('Patrol route published as v3')}>
            Trigger info toast
          </Button>
        </div>
      </Section>

      <Section title="Inline alert">
        <InlineAlert tone="info" title="Switching to the real API changes nothing in this page." />
        <InlineAlert tone="ok" title="Report published" description="Admiralty Holdings can now see this report in their portal." />
        <InlineAlert tone="warn" title="Patrol behind schedule" description="The 21:00 round at Bluewater Towers is 40 minutes behind." />
        <InlineAlert tone="critical" title="No-show" description="Tunde Adeyemi did not check in for the 19:00 shift at Bluewater Towers." />
      </Section>

      <Section title="Banner">
        <Banner tone="maintenance" message="Scheduled maintenance tonight 02:00 - 02:30 WAT." />
        <Banner tone="offline" message="You're offline. Changes will send when you reconnect." />
        <Banner tone="support" message="Support session in Ikenga Guard Services · started 21:05 · every action is logged" action={<Button size="sm" variant="secondary" className="bg-white/10 text-white border-white/30 hover:bg-white/20">End session</Button>} />
      </Section>

      <Section title="Modal and confirm dialog">
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => setModalOpen(true)}>
            Open modal
          </Button>
          <Button variant="secondary" onClick={() => setPlainConfirm(true)}>
            Confirm (plain)
          </Button>
          <Button variant="danger" onClick={() => setReasonConfirm(true)}>
            Deactivate employee (reason)
          </Button>
          <Button variant="danger" onClick={() => setTypedConfirm(true)}>
            Suspend company (typed name)
          </Button>
          <Button variant="secondary" onClick={() => setPaletteOpen(true)}>
            Open command palette
          </Button>
        </div>
      </Section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Publish report"
        description="Admiralty Holdings will be able to see this report in their portal."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setModalOpen(false);
                toast.success('Report published');
              }}
            >
              Publish
            </Button>
          </>
        }
      >
        <p className="text-body-sm text-text-secondary">This can't be undone, but you can unpublish it later from the Reports hub.</p>
      </Modal>

      <ConfirmDialog
        open={plainConfirm}
        onClose={() => setPlainConfirm(false)}
        onConfirm={() => {
          setPlainConfirm(false);
          toast.success('Confirmed');
        }}
        title="Cancel this shift?"
        description="The assigned guard will be notified."
        confirmLabel="Cancel shift"
        tone="danger"
      />

      <ConfirmDialog
        open={reasonConfirm}
        onClose={() => setReasonConfirm(false)}
        onConfirm={() => {
          setReasonConfirm(false);
          toast.success('Employee deactivated');
        }}
        title="Deactivate Chinedu Okafor?"
        description="They'll lose app access immediately."
        confirmLabel="Deactivate"
        requireReason
      />

      <ConfirmDialog
        open={typedConfirm}
        onClose={() => setTypedConfirm(false)}
        onConfirm={() => {
          setTypedConfirm(false);
          toast.success('Company suspended');
        }}
        title="Suspend Ikenga Guard Services?"
        description="They'll lose access to the office app until reactivated."
        confirmLabel="Suspend company"
        requireReason
        typedConfirmationText="Ikenga Guard Services"
      />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
