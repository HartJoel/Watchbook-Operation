import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MyAccountPage } from '../pages/account/my-account-page';
import { ActivateAccountPage } from '../pages/auth/activate-account-page';
import { AlertsPage } from '../pages/alerts/alerts-page';
import { AttendancePage } from '../pages/attendance/attendance-page';
import { ClientDetailPage } from '../pages/clients/client-detail-page';
import { ClientsListPage } from '../pages/clients/clients-list-page';
import { ChooseCompanyPage } from '../pages/auth/choose-company-page';
import { DashboardPage } from '../pages/dashboard/dashboard-page';
import { ForgotPasswordPage } from '../pages/auth/forgot-password-page';
import { RegisterCompanyPage } from '../pages/auth/register-company-page';
import { ResetPasswordPage } from '../pages/auth/reset-password-page';
import { SignInPage } from '../pages/auth/sign-in-page';
import { DeploymentsListPage } from '../pages/deployments/deployments-list-page';
import { EmployeeProfilePage } from '../pages/employees/employee-profile-page';
import { EmployeesListPage } from '../pages/employees/employees-list-page';
import { GalleryPage } from '../pages/gallery-page';
import { HandoversPage } from '../pages/handovers/handovers-page';
import { IncidentCasePage } from '../pages/incidents/incident-case-page';
import { IncidentsPage } from '../pages/incidents/incidents-page';
import { InspectionsPage } from '../pages/inspections/inspections-page';
import { LiveBoardPage } from '../pages/live-board/live-board-page';
import { PatrolsPage } from '../pages/patrols/patrols-page';
import { PlaceholderPage } from '../pages/placeholder-page';
import { RosterPage } from '../pages/roster/roster-page';
import { ReportsPage } from '../pages/reports/reports-page';
import { RoutineReportsPage } from '../pages/routine-reports/routine-reports-page';
import { AuditLogPage } from '../pages/settings/audit-log-page';
import { CompanySettingsPage } from '../pages/settings/company-settings-page';
import { SetupChecklistPage } from '../pages/setup/setup-checklist-page';
import { SiteDetailPage } from '../pages/sites/site-detail-page';
import { SiteFormPage } from '../pages/sites/site-form-page';
import { SitesListPage } from '../pages/sites/sites-list-page';
import { SysErrorPage } from '../pages/sys/sys-error-page';
import { AppShell } from './shell/app-shell';
import { galleryNavItem, navGroups } from './shell/nav-items';

const placeholderRoutes = navGroups.flatMap((group) =>
  group.items
    .filter(
      (item) =>
        item.path !== '/settings/company' &&
        item.path !== '/sites' &&
        item.path !== '/clients' &&
        item.path !== '/employees' &&
        item.path !== '/deployments' &&
        item.path !== '/alerts' &&
        item.path !== '/live-board' &&
        item.path !== '/attendance' &&
        item.path !== '/roster' &&
        item.path !== '/incidents' &&
        item.path !== '/routine-reports' &&
        item.path !== '/patrols' &&
        item.path !== '/inspections' &&
        item.path !== '/handovers' &&
        item.path !== '/reports' &&
        item.path !== '/settings/audit-log',
    )
    .map((item) => ({
      path: item.path.slice(1),
      element: <PlaceholderPage title={item.label} group={group.label} />,
    })),
);

export const router = createBrowserRouter([
  { path: '/sign-in', element: <SignInPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/reset-password', element: <ResetPasswordPage /> },
  { path: '/activate-account', element: <ActivateAccountPage /> },
  { path: '/choose-company', element: <ChooseCompanyPage /> },
  { path: '/register-company', element: <RegisterCompanyPage /> },
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/live-board" replace /> },
      { path: 'live-board', element: <LiveBoardPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'alerts', element: <AlertsPage /> },
      { path: 'attendance', element: <AttendancePage /> },
      { path: 'roster', element: <RosterPage /> },
      { path: 'patrols', element: <PatrolsPage /> },
      { path: 'inspections', element: <InspectionsPage /> },
      { path: 'handovers', element: <HandoversPage /> },
      { path: 'incidents', element: <IncidentsPage /> },
      { path: 'incidents/:id', element: <IncidentCasePage /> },
      { path: 'routine-reports', element: <RoutineReportsPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'setup', element: <SetupChecklistPage /> },
      ...placeholderRoutes,
      { path: galleryNavItem.path.slice(1), element: <GalleryPage /> },
      { path: 'account', element: <MyAccountPage /> },
      { path: 'settings/company', element: <CompanySettingsPage /> },
      { path: 'settings/audit-log', element: <AuditLogPage /> },
      { path: 'clients', element: <ClientsListPage /> },
      { path: 'clients/:id', element: <ClientDetailPage /> },
      { path: 'employees', element: <EmployeesListPage /> },
      { path: 'employees/:id', element: <EmployeeProfilePage /> },
      { path: 'deployments', element: <DeploymentsListPage /> },
      { path: 'sites', element: <SitesListPage /> },
      { path: 'sites/new', element: <SiteFormPage /> },
      { path: 'sites/:id/edit', element: <SiteFormPage /> },
      { path: 'sites/:id', element: <SiteDetailPage /> },
      { path: '*', element: <SysErrorPage variant="not-found" /> },
    ],
  },
]);
