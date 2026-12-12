import { createBrowserRouter, Navigate } from 'react-router-dom';
import { GalleryPage } from '../pages/gallery-page';
import { PlaceholderPage } from '../pages/placeholder-page';
import { AppShell } from './shell/app-shell';
import { galleryNavItem, navGroups } from './shell/nav-items';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/live-board" replace /> },
      ...navGroups.flatMap((group) =>
        group.items.map((item) => ({
          path: item.path.slice(1),
          element: <PlaceholderPage title={item.label} group={group.label} />,
        })),
      ),
      { path: galleryNavItem.path.slice(1), element: <GalleryPage /> },
    ],
  },
]);
