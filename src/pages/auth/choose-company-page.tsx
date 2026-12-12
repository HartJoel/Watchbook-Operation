import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../../components/avatar';
import { useDemo } from '../../app/theme/demo-context';
import { authCompanies, type AuthCompany } from '../../lib/mock-data';
import { AuthLayout } from './auth-layout';

// AUTH-06 Choose company
export function ChooseCompanyPage() {
  const navigate = useNavigate();
  const { setRole } = useDemo();

  const handleChoose = (company: AuthCompany) => {
    setRole(company.role);
    navigate('/live-board');
  };

  return (
    <AuthLayout wide>
      <h1 className="text-title-1 font-semibold text-text">Choose a company</h1>
      <p className="mt-1 text-body-sm text-text-secondary">You have access to {authCompanies.length} companies.</p>

      <div className="mt-6 flex flex-col gap-2">
        {authCompanies.map((company) => (
          <button
            key={company.id}
            type="button"
            onClick={() => handleChoose(company)}
            className="flex w-full items-center gap-3 rounded-card border border-border bg-surface p-3 text-left transition-colors hover:bg-surface-sunken"
          >
            <Avatar name={company.name} size={40} />
            <span className="flex-1">
              <span className="block text-body font-medium text-text">{company.name}</span>
              <span className="block text-body-sm text-text-secondary">{company.role}</span>
            </span>
            <ChevronRight size={18} className="text-text-tertiary" aria-hidden="true" />
          </button>
        ))}
      </div>
    </AuthLayout>
  );
}
