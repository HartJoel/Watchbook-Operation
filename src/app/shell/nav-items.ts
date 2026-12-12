import {
  AlertTriangle,
  Bell,
  Blocks,
  Building2,
  CalendarClock,
  ClipboardCheck,
  CreditCard,
  FileBarChart2,
  History,
  LayoutDashboard,
  MapPin,
  NotebookPen,
  Repeat2,
  Route as RouteIcon,
  Settings,
  Shuffle,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    label: 'Operations',
    items: [
      { label: 'Live board', path: '/live-board', icon: LayoutDashboard },
      { label: 'Alerts', path: '/alerts', icon: Bell },
      { label: 'Attendance', path: '/attendance', icon: UserCheck },
      { label: 'Patrols', path: '/patrols', icon: RouteIcon },
      { label: 'Inspections', path: '/inspections', icon: ClipboardCheck },
      { label: 'Handovers', path: '/handovers', icon: Repeat2 },
      { label: 'Incidents', path: '/incidents', icon: AlertTriangle },
      { label: 'Routine reports', path: '/routine-reports', icon: NotebookPen },
    ],
  },
  {
    label: 'Planning',
    items: [
      { label: 'Roster', path: '/roster', icon: CalendarClock },
      { label: 'Deployments', path: '/deployments', icon: Shuffle },
    ],
  },
  {
    label: 'People',
    items: [{ label: 'Employees', path: '/employees', icon: Users }],
  },
  {
    label: 'Clients and sites',
    items: [
      { label: 'Clients', path: '/clients', icon: Building2 },
      { label: 'Sites', path: '/sites', icon: MapPin },
    ],
  },
  {
    label: 'Reports',
    items: [{ label: 'Reports', path: '/reports', icon: FileBarChart2 }],
  },
  {
    label: 'Settings',
    items: [
      { label: 'Company settings', path: '/settings/company', icon: Settings },
      { label: 'Audit log', path: '/settings/audit-log', icon: History },
      { label: 'Plan and billing', path: '/settings/billing', icon: CreditCard },
    ],
  },
];

export const galleryNavItem: NavItem = { label: 'Gallery', path: '/gallery', icon: Blocks };

export const allNavItems: NavItem[] = [...navGroups.flatMap((g) => g.items), galleryNavItem];
