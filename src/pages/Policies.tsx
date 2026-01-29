import { useMemo, useState } from 'react';
import { Button } from '../components/ui/Button';

type Policy = {
  id: string;
  name: string;
  description: string;
  applicableEmployees: string;
  lastUpdated: string;
  vestingStructure: {
    cliff: string;
    cadence: string;
    duration: string;
  };
};

const policiesMock: Policy[] = [
  {
    id: 'pol_001',
    name: 'Standard 4-Year Vesting',
    description: 'Standard ESOP policy with 1-year cliff and monthly vesting thereafter. Applies to all full-time employees joining after 2022.',
    applicableEmployees: 'All employees',
    lastUpdated: '2024-03-15',
    vestingStructure: {
      cliff: '1 year',
      cadence: 'Monthly',
      duration: '4 years',
    },
  },
  {
    id: 'pol_002',
    name: 'Executive Accelerated Vesting',
    description: 'Accelerated vesting schedule for executive team members with 6-month cliff and quarterly vesting.',
    applicableEmployees: 'Executive team',
    lastUpdated: '2024-02-28',
    vestingStructure: {
      cliff: '6 months',
      cadence: 'Quarterly',
      duration: '3 years',
    },
  },
  {
    id: 'pol_003',
    name: 'Immediate Vesting - Advisors',
    description: 'Immediate vesting for advisors and consultants as per advisory agreement terms.',
    applicableEmployees: 'Advisors & Consultants',
    lastUpdated: '2024-01-10',
    vestingStructure: {
      cliff: 'Immediate',
      cadence: 'Immediate',
      duration: 'Immediate',
    },
  },
];

const StepBlock = ({ step, title, chips }: { step: string; title: string; chips: string[] }) => (
  <div className="flex flex-col items-center">
    <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold mb-2">
      {step}
    </div>
    <div className="text-sm font-medium text-gray-900 mb-2">{title}</div>
    <div className="flex flex-wrap gap-1 justify-center">
      {chips.map((chip, idx) => (
        <div key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
          {chip}
        </div>
      ))}
    </div>
  </div>
);

const StepArrow = () => (
  <div className="flex items-center justify-center">
    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  </div>
);

const VestingSteps = ({ policy }: { policy: Policy }) => {
  const isNA = policy.vestingStructure.duration === 'N/A';
  const isImmediate = policy.vestingStructure.duration.toLowerCase().includes('immediate');

  if (isNA) {
    return (
      <div className="flex items-center justify-center gap-2">
        <StepBlock step="1" title="No grants" chips={["Issuance restricted"]} />
      </div>
    );
  }

  if (isImmediate) {
    return (
      <div className="flex items-center justify-center gap-2">
        <StepBlock step="1" title="Grant" chips={["Issued"]} />
        <StepArrow />
        <StepBlock step="2" title="Vests" chips={["Immediate", "100%"]} />
        <StepArrow />
        <StepBlock step="3" title="Complete" chips={["Done"]} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <StepBlock step="1" title="Cliff" chips={[policy.vestingStructure.cliff]} />
      <StepArrow />
      <StepBlock step="2" title="Vests" chips={[policy.vestingStructure.cadence]} />
      <StepArrow />
      <StepBlock step="3" title="Complete" chips={[policy.vestingStructure.duration, "100%"]} />
    </div>
  );
};

export const Policies = () => {
  const [query, setQuery] = useState('');
  const [vestingType, setVestingType] = useState<'all' | 'standard' | 'custom' | 'immediate'>('all');
  const [sortBy, setSortBy] = useState<'updated_desc' | 'updated_asc'>('updated_desc');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setSelectedId(prev => prev === id ? null : id);
  };

  const getVestingType = (policy: Policy) => {
    if (policy.vestingStructure.duration.toLowerCase().includes('immediate')) return 'immediate';
    if (policy.vestingStructure.cliff === '1 year' && policy.vestingStructure.cadence === 'Monthly') return 'standard';
    return 'custom';
  };

  const parseUpdated = (dateStr: string) => new Date(dateStr).getTime();

  const filteredPolicies = useMemo(() => {
    let filtered = policiesMock.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.applicableEmployees.toLowerCase().includes(query)
    );

    filtered = filtered.filter(p => {
      const policyType = getVestingType(p);
      return vestingType === 'all' || policyType === vestingType;
    });

    filtered.sort((a, b) => {
      const da = parseUpdated(a.lastUpdated);
      const db = parseUpdated(b.lastUpdated);
      return sortBy === 'updated_desc' ? db - da : da - db;
    });

    return filtered;
  }, [policiesMock, query, sortBy, vestingType]);

  return (
    <div className="space-y-8">
      {/* Refined Page Header with Context */}
      <div className="py-8">
        <div className="flex items-center gap-4 mb-3">
          <h1 className="text-4xl font-light text-gray-900">ESOP Policies</h1>
          <div className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
            {policiesMock.length} active
          </div>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl">
          Company-wide equity policies and vesting rules
        </p>
      </div>

      {/* Polished Policy Management Controls */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search policies..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex items-center gap-3">
            {/* Vesting Type Filter */}
            <div className="relative">
              <select
                value={vestingType}
                onChange={(e) => setVestingType(e.target.value as 'all' | 'standard' | 'custom' | 'immediate')}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-lg pl-4 pr-8 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200 cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="standard">Standard</option>
                <option value="custom">Custom</option>
                <option value="immediate">Immediate</option>
              </select>
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Sort Options */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'updated_desc' | 'updated_asc')}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-lg pl-4 pr-8 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200 cursor-pointer"
              >
                <option value="updated_desc">Recently Updated</option>
                <option value="updated_asc">Oldest Updated</option>
              </select>
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Create Policy Button */}
            <Button type="button" variant="primary" className="shadow-sm">
              Create Policy
            </Button>
          </div>
        </div>
        
        {/* Active Filters Summary */}
        {(query || vestingType !== 'all') && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span>Active filters:</span>
              {query && (
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                  Search: "{query}"
                </span>
              )}
              {vestingType !== 'all' && (
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                  Type: {vestingType}
                </span>
              )}
              <button
                onClick={() => {
                  setQuery('');
                  setVestingType('all');
                }}
                className="ml-auto text-gray-500 hover:text-gray-700 transition-colors"
              >
                Clear all
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Dashboard-Grade Policy Cards */}
      {filteredPolicies.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No policies found</h3>
          <p className="text-gray-600 mb-6">
            {query ? 'Try adjusting your search or filters' : 'Create your first ESOP policy to get started'}
          </p>
          {!query && (
            <Button type="button" variant="primary">
              Create new policy
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPolicies.map((policy) => {
            const isSelected = selectedId === policy.id;
            const type = getVestingType(policy);
            
            return (
              <div key={policy.id} className="group">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
                  {/* Main Card Content */}
                  <div 
                    className="p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                    onClick={() => toggle(policy.id)}
                  >
                    <div className="flex items-start gap-6">
                      {/* Left: Policy Info */}
                      <div className="flex-1 min-w-0">
                        {/* Policy Name with Type Badge */}
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-lg font-medium text-gray-900">{policy.name}</h3>
                          <div className={`
                            px-2 py-1 text-xs font-medium rounded-full
                            ${type === 'standard' ? 'bg-blue-100 text-blue-700' : 
                              type === 'immediate' ? 'bg-green-100 text-green-700' : 
                              type === 'custom' ? 'bg-purple-100 text-purple-700' : 
                              'bg-gray-100 text-gray-700'}
                          `}>
                            {type}
                          </div>
                        </div>
                        
                        {/* Vesting Structure Visualization */}
                        <div className="mb-4">
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="text-gray-600">Cliff:</span>
                              <span className="font-medium text-gray-900">{policy.vestingStructure.cliff}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-600">Cadence:</span>
                              <span className="font-medium text-gray-900">{policy.vestingStructure.cadence}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                              <span className="text-gray-600">Duration:</span>
                              <span className="font-medium text-gray-900">{policy.vestingStructure.duration}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Applicability Summary */}
                        <div className="flex items-center gap-6 text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span>{policy.applicableEmployees}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Updated {policy.lastUpdated}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Right: Expand Affordance */}
                      <div className="flex flex-col items-center gap-2 flex-shrink-0">
                        <div className={`
                          w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200
                          ${isSelected 
                            ? 'bg-blue-100 text-blue-600' 
                            : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-gray-600'
                          }
                        `}>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <span className="text-xs text-gray-500">
                          {isSelected ? 'Collapse' : 'Expand'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Expanded Details */}
                  {isSelected && (
                    <div className="border-t border-gray-100 bg-gray-50 p-6">
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-3">Vesting Schedule</h4>
                        <VestingSteps policy={policy} />
                      </div>
                      
                      <div className="pt-4 border-t border-gray-200">
                        <p className="text-sm text-gray-600">
                          {policy.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
