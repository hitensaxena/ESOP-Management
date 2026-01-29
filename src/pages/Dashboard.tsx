type EsopPlanSummary = {
  planName: string;
  asOfDate: string;
  poolSizeOptions: number;
  allocatedOptions: number;
  employeesWithEsops: number;
  vestedPercent: number;
};

const plan: EsopPlanSummary = {
  planName: 'FY2026 ESOP Plan',
  asOfDate: 'Jan 29, 2026',
  poolSizeOptions: 10_000_000,
  allocatedOptions: 6_200_000,
  employeesWithEsops: 142,
  vestedPercent: 47,
};

const formatNumber = (n: number) => new Intl.NumberFormat('en-US').format(n);

export const Dashboard = () => {
  const unallocated = plan.poolSizeOptions - plan.allocatedOptions;
  const allocatedPercent = Math.round((plan.allocatedOptions / plan.poolSizeOptions) * 100);
  const remainingPoolPercent = Math.max(0, 100 - allocatedPercent);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8">
      {/* Dashboard Header - Clean & Professional */}
      <div className="py-8">
        <div className="flex items-center gap-4 mb-3">
          <h1 className="text-4xl font-light text-gray-900">
            {getGreeting()}, Acme Corp
          </h1>
        </div>
        <p className="text-lg text-gray-600">
          Employee equity ownership program overview
        </p>
      </div>

      {/* Refined Metrics Grid - Standardized Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Primary Metric - ESOP Pool */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">ESOP Pool</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{formatNumber(plan.poolSizeOptions)}</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            {allocatedPercent}% allocated
          </div>
        </div>

        {/* Allocated Metric */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Allocated</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{formatNumber(plan.allocatedOptions)}</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-gray-500">
              {formatNumber(plan.employeesWithEsops)} employees
            </div>
          </div>
        </div>

        {/* Vested Metric */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Vested</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{plan.vestedPercent}%</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-green-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center text-xs text-green-600">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              On track
            </div>
          </div>
        </div>

        {/* Remaining Metric */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Remaining</div>
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{formatNumber(unallocated)}</div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-amber-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-gray-500">
              {remainingPoolPercent}% available
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vesting Process - Educational Stepper */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Vesting Process</h3>
          
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-green-100 border-2 border-green-300 flex items-center justify-center">
                  <span className="text-green-600 text-sm font-semibold">✓</span>
                </div>
                <div className="w-0.5 h-16 bg-green-200 mt-2"></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-gray-900">Initial Cliff</h4>
                  <span className="text-xs text-gray-500">12 months</span>
                </div>
                <p className="text-sm text-gray-600">No vesting during first year. Builds long-term commitment.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-300 flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-semibold">→</span>
                </div>
                <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-gray-900">Quarterly Vesting</h4>
                  <span className="text-xs text-gray-500">Every 3 months</span>
                </div>
                <p className="text-sm text-gray-600">25% of remaining grants vest each quarter. Predictable schedule.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 text-sm font-medium">3</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-gray-900">Full Vesting</h4>
                  <span className="text-xs text-gray-500">4 years total</span>
                </div>
                <p className="text-sm text-gray-600">100% of grants vested. Complete ownership earned.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ESOP Health Indicators */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">ESOP Health Indicators</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Indicator 1 */}
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-green-900">Healthy Vesting</div>
                  <div className="text-sm text-green-700">47% on track</div>
                </div>
              </div>
            </div>

            {/* Indicator 2 */}
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-amber-900">Pool Usage</div>
                  <div className="text-sm text-amber-700">68% allocated</div>
                </div>
              </div>
            </div>

            {/* Indicator 3 */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-blue-900">Active Employees</div>
                  <div className="text-sm text-blue-700">89% retained</div>
                </div>
              </div>
            </div>

            {/* Indicator 4 */}
            <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-purple-900">Grant Activity</div>
                  <div className="text-sm text-purple-700">12 this month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity - Premium Vertical Feed */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h3>
        
        <div className="space-y-8">
          {/* Today */}
          <div>
            <div className="text-xs font-medium text-gray-500 mb-4 tracking-wide">TODAY</div>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-2 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                <div className="flex-1 pb-4 border-b border-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">Alex Morgan</div>
                    <div className="text-xs text-gray-400">2h ago</div>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">Grant issued</div>
                  <div className="text-xs text-gray-500">+120,000 options allocated</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="mt-2 w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">Priya Nair</div>
                    <div className="text-xs text-gray-400">5h ago</div>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">Milestone vested</div>
                  <div className="text-xs text-gray-500">+15,000 options vested</div>
                </div>
              </div>
            </div>
          </div>

          {/* Yesterday */}
          <div>
            <div className="text-xs font-medium text-gray-500 mb-4 tracking-wide">YESTERDAY</div>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-2 w-2 h-2 rounded-full bg-amber-500 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">Jordan Lee</div>
                    <div className="text-xs text-gray-400">1d ago</div>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">Exit recorded</div>
                  <div className="text-xs text-gray-500">Grants under review</div>
                </div>
              </div>
            </div>
          </div>

          {/* This Week */}
          <div>
            <div className="text-xs font-medium text-gray-500 mb-4 tracking-wide">THIS WEEK</div>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-2 w-2 h-2 rounded-full bg-gray-400 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">Sana Kapoor</div>
                    <div className="text-xs text-gray-400">3d ago</div>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">Grant adjusted</div>
                  <div className="text-xs text-gray-500">+10,000 options</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="mt-2 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">Raj Patel</div>
                    <div className="text-xs text-gray-400">4d ago</div>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">New hire onboarded</div>
                  <div className="text-xs text-gray-500">ESOP grant finalized</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
