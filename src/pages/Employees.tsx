import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/StatusBadge';

type EmployeeStatus = 'active' | 'exited';
type VestingState = 'vested' | 'unvested';

type EmployeeRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  esopGranted: number;
  vestedPercent: number;
  status: EmployeeStatus;
  vestingState: VestingState;
};

const makeEmployees = (): EmployeeRow[] => {
  const firstNames = [
    'Alex',
    'Priya',
    'Jordan',
    'Sana',
    'Miguel',
    'Aisha',
    'Rohan',
    'Mei',
    'Noah',
    'Isha',
    'Sam',
    'Fatima',
    'Daniel',
    'Nina',
    'Omar',
    'Arjun',
    'Leah',
    'Kiran',
    'Hugo',
    'Ananya',
  ];
  const lastNames = [
    'Morgan',
    'Nair',
    'Lee',
    'Kapoor',
    'Santos',
    'Khan',
    'Sharma',
    'Chen',
    'Davis',
    'Patel',
    'Nguyen',
    'Ali',
    'Park',
    'Kim',
    'Brown',
    'Singh',
    'Garcia',
    'Hernandez',
    'Wilson',
    'Bose',
  ];
  const rolesByDept: Array<{ department: string; roles: string[] }> = [
    { department: 'Engineering', roles: ['Software Engineer', 'Senior Engineer', 'Tech Lead', 'Engineering Manager'] },
    { department: 'Product', roles: ['Product Manager', 'Senior PM', 'Product Analyst'] },
    { department: 'Sales', roles: ['Account Executive', 'Sales Manager', 'Sales Ops'] },
    { department: 'Finance', roles: ['Financial Analyst', 'Finance Manager'] },
    { department: 'People Ops', roles: ['HRBP', 'People Ops Specialist', 'Recruiter'] },
    { department: 'Operations', roles: ['Ops Manager', 'Program Manager'] },
  ];

  const rows: EmployeeRow[] = [];
  const total = 84;
  for (let i = 0; i < total; i += 1) {
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[(i * 7) % lastNames.length];
    const name = `${fn} ${ln}`;
    const email = `${fn}.${ln}${i}@example.com`.toLowerCase();

    const dept = rolesByDept[i % rolesByDept.length];
    const role = dept.roles[(i * 3) % dept.roles.length];

    const esopGranted = 25_000 + (i % 10) * 10_000 + ((i * 17) % 5) * 5_000;
    const vestedPercent = Math.min(100, (i * 7) % 120);
    const status: EmployeeStatus = i % 9 === 0 ? 'exited' : 'active';
    const vestingState: VestingState = vestedPercent >= 50 ? 'vested' : 'unvested';

    rows.push({
      id: `emp_${String(i + 1).padStart(3, '0')}`,
      name,
      email,
      role,
      department: dept.department,
      esopGranted,
      vestedPercent,
      status,
      vestingState,
    });
  }
  return rows;
};

export const Employees = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EmployeeStatus>('all');
  const [vestingFilter, setVestingFilter] = useState<'all' | VestingState>('all');
  const [showFilters, setShowFilters] = useState(false);

  const employees = useMemo(() => makeEmployees(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return employees.filter((e) => {
      const matchesQuery =
        q.length === 0 || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
      const matchesVesting = vestingFilter === 'all' || e.vestingState === vestingFilter;
      return matchesQuery && matchesStatus && matchesVesting;
    });
  }, [employees, query, statusFilter, vestingFilter]);

  const classify = (e: EmployeeRow): 'fully_vested' | 'in_vesting' | 'exited' => {
    if (e.status === 'exited') return 'exited';
    if (e.vestedPercent >= 100) return 'fully_vested';
    return 'in_vesting';
  };

  const grouped = useMemo(() => {
    const buckets: Record<'fully_vested' | 'in_vesting' | 'exited', EmployeeRow[]> = {
      fully_vested: [],
      in_vesting: [],
      exited: [],
    };

    filtered.forEach((e) => {
      buckets[classify(e)].push(e);
    });

    buckets.fully_vested.sort((a, b) => b.vestedPercent - a.vestedPercent);
    buckets.in_vesting.sort((a, b) => b.vestedPercent - a.vestedPercent);
    buckets.exited.sort((a, b) => b.vestedPercent - a.vestedPercent);

    return buckets;
  }, [filtered]);

  const EmployeeCard = ({ employee }: { employee: EmployeeRow }) => {
    const vested = Math.max(0, Math.min(100, employee.vestedPercent));
    const unvested = Math.max(0, 100 - vested);
    
    // Generate consistent avatar based on employee ID
    const avatarColors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-amber-500', 'bg-pink-500', 'bg-indigo-500'];
    const avatarColor = avatarColors[parseInt(employee.id.replace(/\D/g, '')) % avatarColors.length];
    const initials = employee.name.split(' ').map(n => n[0]).join('').toUpperCase();

    return (
      <div className="group relative bg-white hover:bg-gray-50 transition-colors duration-200">
        {/* Subtle separator */}
        <div className="absolute inset-x-0 top-0 h-px bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
        
        <div className="p-6">
          <div className="flex items-center gap-6">
            {/* Left: Name + Role */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-full ${avatarColor} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}>
                  {initials}
                </div>
                <div className="min-w-0">
                  <div className="text-base font-semibold text-gray-900 truncate">{employee.name}</div>
                  <div className="text-sm text-gray-600">{employee.role}</div>
                </div>
              </div>
            </div>

            {/* Center: ESOP Allocation Visualization */}
            <div className="flex-1 max-w-xs">
              <div className="text-xs text-gray-600 mb-2">ESOP Allocation</div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-300"
                  style={{ width: `${vested}%` }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500">{vested}% vested</span>
                <span className="text-xs text-gray-500">{unvested}% unvested</span>
              </div>
            </div>

            {/* Right: Vesting Progress + Status + CTA */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900 tabular-nums">{vested}%</div>
                <div className="text-xs text-gray-500">Progress</div>
              </div>
              <StatusBadge status={employee.status} />
              <Button
                variant="primary"
                type="button"
                onClick={() => navigate(`/employees/${employee.id}`)}
              >
                View Details
              </Button>
            </div>
          </div>
        </div>
        
        {/* Bottom separator */}
        <div className="h-px bg-gray-100"></div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
        {/* Clean Page Header */}
      <div className="py-8">
        <div className="flex items-center gap-4 mb-3">
          <h1 className="text-4xl font-light text-gray-900">Employees</h1>
          <div className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
            {employees.length} total
          </div>
        </div>
        <p className="text-lg text-gray-600">
          Employee directory and ESOP details
        </p>
      </div>

      {/* Consolidated Control Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search and Filters */}
          <div className="flex-1 flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex-1 relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search employees..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:bg-gray-100 transition-colors"
              />
              <div className="absolute left-3 top-2.5 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  showFilters || statusFilter !== 'all' || vestingFilter !== 'all'
                    ? 'bg-blue-100 text-blue-700 border border-blue-200 hover:bg-blue-200'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Filters {((statusFilter !== 'all' || vestingFilter !== 'all') && !showFilters) && `(${(statusFilter !== 'all' ? 1 : 0) + (vestingFilter !== 'all' ? 1 : 0)})`}
              </button>
              
              <div className="text-sm text-gray-500">
                {filtered.length} of {employees.length}
              </div>
            </div>
          </div>
          
          {/* Primary CTA */}
          <Button variant="primary" type="button" className="whitespace-nowrap">
            Add Employee to ESOP
          </Button>
        </div>
        
        {/* Expandable Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | EmployeeStatus)}
              className="px-3 py-2 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Status: All</option>
              <option value="active">Active</option>
              <option value="exited">Exited</option>
            </select>
            <select
              value={vestingFilter}
              onChange={(e) => setVestingFilter(e.target.value as 'all' | VestingState)}
              className="px-3 py-2 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Vesting: All</option>
              <option value="vested">Vested</option>
              <option value="unvested">Unvested</option>
            </select>
            <button
              onClick={() => {
                setQuery('');
                setStatusFilter('all');
                setVestingFilter('all');
                setShowFilters(false);
              }}
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="space-y-8">
        {/* Employee Cards with Optimized Spacing */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {Object.entries(grouped).map(([status, employees]) => (
            <div key={status} className="divide-y divide-gray-100">
              {employees.map((employee) => (
                <EmployeeCard key={employee.id} employee={employee} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
