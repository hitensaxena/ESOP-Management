import { useLocation } from 'react-router-dom';
import { PageTitle } from './ui/Typography';

export const TopNav = () => {
  const location = useLocation();

  const getPageTitle = (pathname: string): string => {
    const pathSegments = pathname.split('/').filter(Boolean);
    
    if (pathSegments.length === 0) return 'Dashboard';
    if (pathSegments[0] === 'employees' && pathSegments.length === 2) {
      return 'Employee Details';
    }
    
    const titles: Record<string, string> = {
      dashboard: 'Dashboard',
      activity: 'Activity',
      manage: 'Manage',
      employees: 'Employees',
      policies: 'Policies',
      reports: 'Reports',
    };
    
    return titles[pathSegments[0]] || 'Dashboard';
  };

  const currentPage = getPageTitle(location.pathname);

  return (
    <nav className="bg-white border border-gray-100 shadow-sm rounded-2xl px-6 py-3 mb-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between gap-6">
        <PageTitle className="text-xl">{currentPage}</PageTitle>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="h-9 w-64 pl-9 pr-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:bg-gray-100 transition-colors"
            />
            <div className="absolute left-3 top-2.5 text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <button className="relative h-9 w-9 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-700 hover:border-gray-300 transition-all duration-200">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 012-2h3a2 2 0 012 2v6.159c0 .538-.214 1.055-.595 1.436L14 17h5m-5 0v2a2 2 0 002 2h5a2 2 0 002-2v-5a2 2 0 00-2-2h-5z" />
            </svg>
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gray-900 text-white flex items-center justify-center text-sm font-semibold hover:bg-gray-800 transition-colors duration-200">
              JD
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
