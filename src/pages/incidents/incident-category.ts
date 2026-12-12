import { DoorOpen, Flame, Hammer, HeartPulse, KeyRound, PackageX, Search, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { IncidentCategory } from '../../lib/mock-data';

export const categoryMeta: Record<IncidentCategory, { label: string; icon: LucideIcon }> = {
  SUSPICIOUS_ACTIVITY: { label: 'Suspicious activity', icon: Search },
  THEFT: { label: 'Theft', icon: PackageX },
  TRESPASSING: { label: 'Trespassing', icon: DoorOpen },
  VANDALISM: { label: 'Vandalism', icon: Hammer },
  MEDICAL: { label: 'Medical', icon: HeartPulse },
  FIRE: { label: 'Fire', icon: Flame },
  ACCESS_BREACH: { label: 'Access breach', icon: KeyRound },
  OTHER: { label: 'Other', icon: TriangleAlert },
};
