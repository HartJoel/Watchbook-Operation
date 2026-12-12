import { NotebookPen, QrCode, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Button } from '../../components/button';
import { IconButton } from '../../components/icon-button';
import { useToast } from '../../components/toast';
import type { CheckpointRecord } from '../../lib/mock-data';

export interface PrintQrSheetProps {
  open: boolean;
  onClose: () => void;
  siteName: string;
  checkpoints: CheckpointRecord[];
}

/** A4 preview, 3 across. Not a real Modal: print needs this to be the only visible thing on the page. */
export function PrintQrSheet({ open, onClose, siteName, checkpoints }: PrintQrSheetProps) {
  const toast = useToast();

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 print:static print:bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-5 py-3 print:hidden">
        <h2 className="text-title-2 font-semibold text-text">Print QR sheet &middot; {siteName}</h2>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => toast.info('Demo: this would download a PDF of the sheet.')}>
            Download PDF
          </Button>
          <Button onClick={() => window.print()}>Print</Button>
          <IconButton icon={<X size={18} />} label="Close" onClick={onClose} />
        </div>
      </div>

      <div className="mx-auto my-6 w-[210mm] bg-white p-[10mm] shadow-e2 print:my-0 print:shadow-none">
        <div className="grid grid-cols-3 gap-[6mm]">
          {checkpoints.map((cp) => (
            <div key={cp.id} className="flex flex-col items-center gap-2 rounded-card border border-border p-4 text-center">
              <QrCode size={96} className="text-text" aria-hidden="true" />
              <p className="text-body-sm font-semibold text-text">{cp.name}</p>
              <p className="text-caption text-text-secondary">{siteName}</p>
              <p className="font-mono text-caption font-medium text-text">{cp.code}</p>
              <span className="mt-1 flex items-center gap-1 text-caption text-text-tertiary">
                <NotebookPen size={11} aria-hidden="true" />
                watchbook
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
