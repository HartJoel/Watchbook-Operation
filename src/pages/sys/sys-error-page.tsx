import { Ban, SearchX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';

export type SysErrorVariant = 'not-found' | 'no-access';

const copy = {
  'not-found': {
    icon: SearchX,
    title: "This page doesn't exist",
    description: "The page you're looking for may have been moved or the link might be wrong.",
  },
  'no-access': {
    icon: Ban,
    title: "You don't have access to this page",
    description: 'Ask your company admin.',
  },
};

// SYS-02
export function SysErrorPage({ variant }: { variant: SysErrorVariant }) {
  const navigate = useNavigate();
  const { icon: Icon, title, description } = copy[variant];

  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-text-tertiary">
        <Icon size={22} aria-hidden="true" />
      </span>
      <h1 className="text-title-1 font-semibold text-text">{title}</h1>
      <p className="text-body text-text-secondary">{description}</p>
      <Button className="mt-2" onClick={() => navigate('/live-board')}>
        Go to Live board
      </Button>
    </div>
  );
}
