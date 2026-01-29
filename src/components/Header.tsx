import { Button } from './ui/Button';
import { PageTitle } from './ui/Typography';

interface HeaderProps {
  title: string;
  sidebarCollapsed?: boolean;
  onSidebarToggle?: () => void;
}

export const Header = ({ title, sidebarCollapsed, onSidebarToggle }: HeaderProps) => {
  return (
    <header className="h-16 bg-white border border-gray-100 shadow-sm rounded-2xl flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onSidebarToggle}
          className="h-10 w-10 inline-flex items-center justify-center rounded-xl text-gray-600 hover:bg-gray-50 transition-colors border border-gray-100"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className="text-base">{sidebarCollapsed ? '→' : '←'}</span>
        </button>
        <PageTitle className="text-lg">{title}</PageTitle>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="secondary" type="button">
          Settings
        </Button>
        <Button variant="secondary" type="button">
          Profile
        </Button>
      </div>
    </header>
  );
};
