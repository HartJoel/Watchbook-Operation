import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { Modal } from '../../components/modal';
import { useDemo } from '../../app/theme/demo-context';

// SYS-03, shown over whatever page was open when the session ended.
export function SessionExpiredModal() {
  const { sessionExpired, setSessionExpired } = useDemo();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignIn = () => {
    setSessionExpired(false);
    navigate('/sign-in', { state: { from: location.pathname } });
  };

  return (
    <Modal open={sessionExpired} onClose={() => {}} title="Your session has ended" footer={<Button onClick={handleSignIn}>Sign in</Button>}>
      <p className="text-body-sm text-text-secondary">Sign in to continue. You'll come back to this page.</p>
    </Modal>
  );
}
