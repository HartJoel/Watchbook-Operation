import { useState } from 'react';
import { Button } from './button';
import { Modal } from './modal';
import { TextField } from './text-field';

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason?: string) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  tone?: 'danger' | 'primary';
  /** When set, a reason field is required before confirming. */
  requireReason?: boolean;
  /** When set, the person must type this exact text (e.g. a company or employee name) to confirm. */
  typedConfirmationText?: string;
  loading?: boolean;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  tone = 'danger',
  requireReason = false,
  typedConfirmationText,
  loading = false,
}: ConfirmDialogProps) {
  const [reason, setReason] = useState('');
  const [typedText, setTypedText] = useState('');

  const reasonOk = !requireReason || reason.trim().length > 0;
  const typedOk = !typedConfirmationText || typedText === typedConfirmationText;
  const canConfirm = reasonOk && typedOk;

  const handleClose = () => {
    setReason('');
    setTypedText('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={title}
      description={description}
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} disabled={!canConfirm} loading={loading} onClick={() => onConfirm(requireReason ? reason : undefined)}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {requireReason && (
          <TextField label="Reason" placeholder="Why is this happening?" value={reason} onChange={(e) => setReason(e.target.value)} />
        )}
        {typedConfirmationText && (
          <TextField
            label={`Type "${typedConfirmationText}" to confirm`}
            mono
            value={typedText}
            onChange={(e) => setTypedText(e.target.value)}
          />
        )}
      </div>
    </Modal>
  );
}
