import { Camera, MapPin, Smartphone, User } from 'lucide-react';
import { formatDateTime } from '../lib/format';
import { GeofenceResultTag, type GeofenceResult } from './geofence-result-tag';

export interface EvidencePanelProps {
  photoUrl?: string;
  siteName: string;
  geofenceResult: GeofenceResult;
  accuracyMeters: number;
  timeOnDevice: string;
  timeReceived: string;
  device: string;
  who: string;
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 text-text-tertiary">{icon}</span>
      <div>
        <p className="text-caption text-text-tertiary">{label}</p>
        <p className="text-body-sm text-text">{value}</p>
      </div>
    </div>
  );
}

/** Proof for a record that can be disputed: photo, location result, device times and who. */
export function EvidencePanel({ photoUrl, siteName, geofenceResult, accuracyMeters, timeOnDevice, timeReceived, device, who }: EvidencePanelProps) {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4">
      <div className="flex aspect-video items-center justify-center rounded-card bg-surface-sunken text-text-tertiary">
        {photoUrl ? (
          <img src={photoUrl} alt="Evidence photo" className="h-full w-full rounded-card object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-1.5">
            <Camera size={22} aria-hidden="true" />
            <span className="text-caption">No photo attached</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between rounded-card bg-surface-sunken px-3 py-2">
        <div className="flex items-center gap-2 text-body-sm text-text">
          <MapPin size={14} className="text-text-tertiary" aria-hidden="true" />
          {siteName}
        </div>
        <GeofenceResultTag value={geofenceResult} accuracyMeters={accuracyMeters} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Row icon={<Smartphone size={16} />} label="Time on device" value={<span className="font-mono">{formatDateTime(timeOnDevice)}</span>} />
        <Row icon={<Smartphone size={16} />} label="Time received" value={<span className="font-mono">{formatDateTime(timeReceived)}</span>} />
        <Row icon={<Smartphone size={16} />} label="Device" value={device} />
        <Row icon={<User size={16} />} label="Who" value={who} />
      </div>
    </div>
  );
}
