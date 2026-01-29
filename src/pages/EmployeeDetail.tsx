import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/StatusBadge';

type EmployeeStatus = 'active' | 'exited';

type VestingMilestone = {
  id: string;
  date: string;
  percentVested: number;
  optionsUnlocked: number;
};

type GrantHistoryRow = {
  id: string;
  grantDate: string;
  options: number;
  vestingRule: string;
  notes: string;
};

type EmployeeEsopProfile = {
  id: string;
  name: string;
  role: string;
  department: string;
  joiningDate: string;
  status: EmployeeStatus;
  totalGranted: number;
  totalVested: number;
  totalUnvested: number;
  cliffDate: string;
  vestingEndDate: string;
  vestingSchedule: VestingMilestone[];
  grants: GrantHistoryRow[];
};

const formatNumber = (n: number) => new Intl.NumberFormat('en-US').format(n);

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const deriveProfileFromId = (employeeId: string): EmployeeEsopProfile => {
  const num = Number(employeeId.replace(/\D/g, '')) || 1;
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
  ];
  const lastNames = ['Morgan', 'Nair', 'Lee', 'Kapoor', 'Santos', 'Khan', 'Sharma', 'Chen', 'Davis', 'Patel'];
  const rolesByDept: Array<{ department: string; roles: string[] }> = [
    { department: 'Engineering', roles: ['Software Engineer', 'Senior Engineer', 'Tech Lead'] },
    { department: 'Product', roles: ['Product Manager', 'Product Analyst'] },
    { department: 'Finance', roles: ['Financial Analyst', 'Finance Manager'] },
    { department: 'People Ops', roles: ['HRBP', 'Recruiter'] },
    { department: 'Sales', roles: ['Account Executive', 'Sales Ops'] },
  ];

  const fn = firstNames[num % firstNames.length];
  const ln = lastNames[(num * 3) % lastNames.length];
  const dept = rolesByDept[num % rolesByDept.length];
  const role = dept.roles[(num * 5) % dept.roles.length];

  const status: EmployeeStatus = num % 9 === 0 ? 'exited' : 'active';

  const totalGranted = 60_000 + (num % 8) * 25_000 + ((num * 17) % 6) * 10_000;
  const vestedPercent = clamp((num * 11) % 110, 5, 95);
  const totalVested = Math.floor((totalGranted * vestedPercent) / 100);
  const totalUnvested = totalGranted - totalVested;

  const joiningYear = 2021 + (num % 4);
  const joiningMonth = 1 + (num % 12);
  const joiningDate = `${joiningYear}-${String(joiningMonth).padStart(2, '0')}-15`;

  const cliffYear = joiningYear + 1;
  const cliffDate = `${cliffYear}-${String(joiningMonth).padStart(2, '0')}-15`;
  const vestingEndDate = `${joiningYear + 4}-${String(joiningMonth).padStart(2, '0')}-15`;

  const vestingSchedule: VestingMilestone[] = [
    { id: 'm1', date: cliffDate, percentVested: 25, optionsUnlocked: Math.floor(totalGranted * 0.25) },
    { id: 'm2', date: `${cliffYear + 1}-${String(joiningMonth).padStart(2, '0')}-15`, percentVested: 50, optionsUnlocked: Math.floor(totalGranted * 0.25) },
    { id: 'm3', date: `${cliffYear + 2}-${String(joiningMonth).padStart(2, '0')}-15`, percentVested: 75, optionsUnlocked: Math.floor(totalGranted * 0.25) },
    { id: 'm4', date: vestingEndDate, percentVested: 100, optionsUnlocked: Math.floor(totalGranted * 0.25) },
  ];

  const grants: GrantHistoryRow[] = [
    {
      id: 'g1',
      grantDate: `${joiningYear}-${String(joiningMonth).padStart(2, '0')}-20`,
      options: totalGranted,
      vestingRule: '4-year vesting with 1-year cliff',
      notes: 'Initial grant offer',
    },
  ];

  return {
    id: employeeId,
    name: `${fn} ${ln}`,
    role,
    department: dept.department,
    joiningDate,
    status,
    totalGranted,
    totalVested,
    totalUnvested,
    cliffDate,
    vestingEndDate,
    vestingSchedule,
    grants,
  };
};

export const EmployeeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const employeeId = id ?? 'emp_000';
  const [expandedGrants, setExpandedGrants] = useState<Set<string>>(new Set());

  const profile = useMemo(() => deriveProfileFromId(employeeId), [employeeId]);

  const vestedPercent = Math.round((profile.totalVested / profile.totalGranted) * 100);

  const toggleGrantExpansion = (grantId: string) => {
    setExpandedGrants(prev => {
      const next = new Set(prev);
      if (next.has(grantId)) {
        next.delete(grantId);
      } else {
        next.add(grantId);
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      {/* Header - No Background Card */}
      <div className="py-8">
        {/* Back Button */}
        <button 
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Employees
        </button>
        
        {/* Employee Name Row with Actions */}
        <div className="flex items-center justify-between mb-4">
          {/* Employee Name with Status Badge */}
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-light text-gray-900">{profile.name}</h1>
            <StatusBadge status={profile.status} />
          </div>
          
          {/* Actions - Right Aligned */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button type="button" variant="secondary">
              Edit Grant
            </Button>
            <Button type="button" variant="primary">
              New Grant
            </Button>
          </div>
        </div>
        
        {/* Employee Details */}
        <div className="text-lg text-gray-600">
          {profile.role} • {profile.department} • Joined {profile.joiningDate}
        </div>
      </div>

      {/* Metrics Cards - Same as Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Total Granted Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Total Granted</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{formatNumber(profile.totalGranted)}</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            {Math.round((profile.totalGranted / 10000000) * 100)}% of pool
          </div>
        </div>
        
        {/* Allocated Metric */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Allocated</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{formatNumber(profile.totalGranted)}</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            Active grants
          </div>
        </div>
        
        {/* Vested Metric */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Vested</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{formatNumber(profile.totalVested)}</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-green-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Remaining Pool Metric */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Remaining</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{formatNumber(profile.totalUnvested)}</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Vesting Schedule */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-8">Vesting Schedule</h2>
        
        {/* Horizontal Timeline */}
        <div className="relative">
          {/* Timeline Connector */}
          <div className="absolute top-8 left-8 right-8 h-0.5 bg-gray-200"></div>
          
          <div className="flex justify-between relative">
            {profile.vestingSchedule.map((milestone) => {
              const isCompleted = vestedPercent >= milestone.percentVested;
              const isCurrent = vestedPercent >= milestone.percentVested - 25 && vestedPercent < milestone.percentVested;
              
              return (
                <div key={milestone.id} className="flex flex-col items-center flex-1">
                  {/* Milestone Dot */}
                  <div className="relative mb-4">
                    <div className={`
                      w-4 h-4 rounded-full border-2 transition-all duration-300
                      ${isCompleted 
                        ? 'bg-blue-500 border-blue-500' 
                        : isCurrent 
                        ? 'bg-blue-100 border-blue-500 ring-4 ring-blue-50' 
                        : 'bg-white border-gray-300'
                      }
                    `}></div>
                    {isCurrent && (
                      <div className="absolute -inset-2 rounded-full bg-blue-500 opacity-20 animate-pulse"></div>
                    )}
                  </div>
                  
                  {/* Milestone Content */}
                  <div className="text-center">
                    <div className={`
                      text-sm font-medium mb-1
                      ${isCompleted 
                        ? 'text-gray-900' 
                        : isCurrent 
                        ? 'text-blue-600 font-semibold' 
                        : 'text-gray-400'
                      }
                    `}>
                      {milestone.percentVested}%
                    </div>
                    <div className={`
                      text-xs mb-2
                      ${isCompleted 
                        ? 'text-gray-600' 
                        : isCurrent 
                        ? 'text-blue-600' 
                        : 'text-gray-400'
                      }
                    `}>
                      {formatNumber(milestone.optionsUnlocked)} options
                    </div>
                    <div className={`
                      text-xs
                      ${isCompleted 
                        ? 'text-gray-500' 
                        : isCurrent 
                        ? 'text-blue-500 font-medium' 
                        : 'text-gray-400'
                      }
                    `}>
                      {milestone.date}
                    </div>
                    {isCurrent && (
                      <div className="mt-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                        Current
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Progress Summary */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {vestedPercent === 100 
                ? 'All options have been vested'
                : `${formatNumber(profile.totalUnvested)} options remaining to vest`
              }
            </div>
            <div className="text-sm font-medium text-gray-900">
              {vestedPercent}% Complete
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Grant History */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Grant History</h2>
        
        <div className="space-y-4">
          {profile.grants.map((grant) => {
            const isExpanded = expandedGrants.has(grant.id);
            
            return (
              <div key={grant.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Grant Header */}
                <div 
                  className="p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => toggleGrantExpansion(grant.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-base font-medium text-gray-900">
                          {formatNumber(grant.options)} options
                        </div>
                        <div className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                          {grant.vestingRule.split(' ')[0]}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        Granted on {grant.grantDate}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="text-base text-gray-500">
                        {grant.vestingRule}
                      </div>
                      <div className={`
                        w-6 h-6 flex items-center justify-center transition-transform duration-200
                        ${isExpanded ? 'rotate-180' : ''}
                      `}>
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Grant Details (On Expand) */}
                {isExpanded && (
                  <div className="border-t border-gray-100 p-6 bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div>
                        <div className="text-sm font-medium text-gray-900 mb-4">
                          Grant Details
                        </div>
                        <div className="space-y-4">
                          <div>
                            <div className="text-sm text-gray-600 mb-1">Options</div>
                            <div className="text-base font-medium text-gray-900">{formatNumber(grant.options)}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-1">Vesting</div>
                            <div className="text-sm font-medium text-gray-900">{grant.vestingRule}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-1">Date</div>
                            <div className="text-sm font-medium text-gray-900">{grant.grantDate}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-900 mb-4">
                          Status
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium text-green-700">Active</span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-900 mb-4">
                          Notes
                        </div>
                        <div className="text-base text-gray-700">
                          {grant.notes}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Danger Zone - Deliberate & Serious */}
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8">
        {/* Warning Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.928-.833-2.698 0L4.308 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-red-900">Danger Zone</h2>
            <p className="text-sm text-red-700">Irreversible actions that affect employee equity</p>
          </div>
        </div>
        
        {/* Action Cards */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-red-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-semibold text-gray-900">Revoke Grant</div>
                    <div className="text-sm text-gray-600">Permanently remove all unvested options</div>
                  </div>
                </div>
                <div className="text-xs text-red-600 mt-2">
                  ⚠️ This action cannot be undone and will affect the employee's equity
                </div>
              </div>
              
              <Button 
                type="button" 
                variant="secondary"
                className="border-red-300 text-red-700 hover:bg-red-50 hover:border-red-400"
              >
                Revoke Grant
              </Button>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-red-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-semibold text-gray-900">Terminate Employee</div>
                    <div className="text-sm text-gray-600">End employment and process final equity settlement</div>
                  </div>
                </div>
                <div className="text-xs text-red-600 mt-2">
                  ⚠️ This will immediately terminate employment and trigger equity settlement
                </div>
              </div>
              
              <Button 
                type="button" 
                variant="secondary"
                className="border-red-300 text-red-700 hover:bg-red-50 hover:border-red-400"
              >
                Terminate Employee
              </Button>
            </div>
          </div>
        </div>
        
        {/* Final Warning */}
        <div className="mt-6 p-4 bg-red-100 rounded-xl border border-red-200">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-red-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-red-800">
              <strong>Important:</strong> These actions are irreversible and may have legal and financial implications. Please consult with HR and legal teams before proceeding.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
