import { Link, useLocation } from 'react-router-dom';

const NavIcon = ({ name }: { name: 'dashboard' | 'employees' | 'policies' | 'reports' }) => {
  if (name === 'dashboard') {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 13h6v7H4v-7zm10-9h6v16h-6V4zM4 4h6v7H4V4zm10 9h6v7h-6v-7z" />
      </svg>
    );
  }

  if (name === 'employees') {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1m-4 6H2v-2a4 4 0 014-4h3m3-4a4 4 0 110-8 4 4 0 010 8zm6 2a3 3 0 100-6 3 3 0 000 6z" />
      </svg>
    );
  }

  if (name === 'policies') {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" />
      </svg>
    );
  }

  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 19h16M6 17V9m6 8V5m6 12v-6" />
    </svg>
  );
};

const navigationItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' as const },
  { path: '/employees', label: 'Employees', icon: 'employees' as const },
  { path: '/policies', label: 'Policies', icon: 'policies' as const },
  { path: '/reports', label: 'Reports', icon: 'reports' as const },
];

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export const Sidebar = ({ collapsed = false, onToggle }: SidebarProps) => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (location.pathname === path) return true;
    if (path !== '/' && location.pathname.startsWith(`${path}/`)) return true;
    return false;
  };

  return (
    <nav
      className={`fixed left-4 top-4 bottom-4 bg-gray-50 border border-gray-100 shadow-sm rounded-2xl transition-all duration-200 z-20 overflow-hidden ${
        collapsed ? 'w-[72px]' : 'w-[264px]'
      }`}
    >
      <div className="px-4 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gray-900 text-white flex items-center justify-center text-sm font-semibold">
            E
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-sm font-semibold text-gray-900">Equity Console</div>
              <div className="mt-0.5 text-xs text-gray-600">Internal tooling</div>
            </div>
          )}
        </div>
      </div>

      <ul className="px-2 pb-6">
        {navigationItems.map((item) => (
          <li key={item.path} className="mb-1">
            <Link
              to={item.path}
              className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                isActive(item.path)
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:bg-white hover:shadow-sm'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <span className={isActive(item.path) ? 'text-gray-900' : 'text-gray-500'}>
                <NavIcon name={item.icon} />
              </span>
              {!collapsed && <span>{item.label}</span>}
            </Link>
          </li>
        ))}
      </ul>

      <div className="absolute bottom-4 left-0 right-0 px-2 space-y-2">
        {/* Profile Button */}
        <button
          className="w-full flex items-center justify-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-white hover:shadow-sm transition-colors"
          title="Profile"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {!collapsed && <span>Profile</span>}
        </button>
        
        {/* Collapse Button */}
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-white hover:shadow-sm transition-colors"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className="text-base">{collapsed ? '→' : '←'}</span>
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </nav>
  );
};
