import { useState } from 'react';
import { Button } from '../components/ui/Button';

type ReportConfig = {
  id: string;
  title: string;
  insight: string;
  timeRange: string;
  exportLabel: string;
  preview: 'chart' | 'table' | 'forecast';
};

const defaultConfigs: ReportConfig[] = [
  {
    id: 'esop_summary',
    title: 'ESOP Overview',
    insight: 'Complete equity health snapshot with vesting progress and distribution analysis',
    timeRange: 'Last 30 days',
    exportLabel: 'Generate Overview',
    preview: 'chart'
  },
  {
    id: 'employee_allocation',
    title: 'Department Allocation',
    insight: 'Equity distribution patterns across departments and role categories',
    timeRange: 'Current quarter',
    exportLabel: 'View Allocation',
    preview: 'table'
  },
  {
    id: 'vesting_forecast',
    title: 'Vesting Forecast',
    insight: '12-month equity vesting projections and cash flow impact analysis',
    timeRange: 'Next 12 months',
    exportLabel: 'Generate Forecast',
    preview: 'forecast'
  },
  {
    id: 'turnover_impact',
    title: 'Turnover Impact',
    insight: 'Equity cost analysis of employee turnover and retention metrics',
    timeRange: 'YTD comparison',
    exportLabel: 'View Analysis',
    preview: 'chart'
  },
  {
    id: 'compliance_status',
    title: 'Compliance Status',
    insight: 'Regulatory compliance tracking and documentation readiness assessment',
    timeRange: 'Current status',
    exportLabel: 'Review Status',
    preview: 'table'
  },
  {
    id: 'benchmark_analysis',
    title: 'Benchmark Analysis',
    insight: 'Competitive positioning analysis against industry equity standards',
    timeRange: '2024 data',
    exportLabel: 'Generate Report',
    preview: 'chart'
  }
];

const ReportPreview = ({ type }: { type: ReportConfig['preview'] }) => {
  if (type === 'chart') {
    return (
      <div className="h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
        <div className="flex items-end justify-between h-full gap-2">
          <div className="w-8 bg-blue-400 rounded-t" style={{ height: '60%' }}></div>
          <div className="w-8 bg-blue-500 rounded-t" style={{ height: '80%' }}></div>
          <div className="w-8 bg-blue-300 rounded-t" style={{ height: '40%' }}></div>
          <div className="w-8 bg-blue-600 rounded-t" style={{ height: '90%' }}></div>
          <div className="w-8 bg-blue-400 rounded-t" style={{ height: '70%' }}></div>
          <div className="w-8 bg-blue-500 rounded-t" style={{ height: '85%' }}></div>
        </div>
      </div>
    );
  }
  
  if (type === 'table') {
    return (
      <div className="h-32 bg-gray-50 rounded-lg p-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-16 h-3 bg-gray-300 rounded"></div>
            <div className="w-12 h-3 bg-gray-400 rounded"></div>
            <div className="w-8 h-3 bg-gray-300 rounded"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-16 h-3 bg-gray-300 rounded"></div>
            <div className="w-10 h-3 bg-gray-400 rounded"></div>
            <div className="w-6 h-3 bg-gray-300 rounded"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-16 h-3 bg-gray-300 rounded"></div>
            <div className="w-14 h-3 bg-gray-400 rounded"></div>
            <div className="w-4 h-3 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }
  
  if (type === 'forecast') {
    return (
      <div className="h-32 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="text-xs text-gray-600">Q1</div>
            <div className="flex-1 h-2 bg-green-200 rounded-full">
              <div className="h-2 bg-green-500 rounded-full" style={{ width: '35%' }}></div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-gray-600">Q2</div>
            <div className="flex-1 h-2 bg-green-200 rounded-full">
              <div className="h-2 bg-green-500 rounded-full" style={{ width: '48%' }}></div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-gray-600">Q3</div>
            <div className="flex-1 h-2 bg-green-200 rounded-full">
              <div className="h-2 bg-green-500 rounded-full" style={{ width: '62%' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export const Reports = () => {
  const [configs] = useState(defaultConfigs);

  return (
    <div className="space-y-8">
      {/* Insight-Driven Header */}
      <div className="py-8">
        <div className="flex items-center gap-4 mb-3">
          <h1 className="text-4xl font-light text-gray-900">Reports & Insights</h1>
          <div className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
            {configs.length} reports
          </div>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl">
          ESOP data analysis and strategic insights
        </p>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {configs.map((report) => (
          <div key={report.id} className="group">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
              {/* Report Preview */}
              <div className="p-6 pb-4">
                <ReportPreview type={report.preview} />
              </div>
              
              {/* Report Content */}
              <div className="px-6 pb-6">
                {/* Report Name and Time Range */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                  <div className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                    {report.timeRange}
                  </div>
                </div>
                
                {/* Insight-Focused Description */}
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {report.insight}
                </p>
                
                {/* Export or View CTA */}
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="primary" 
                    className="flex-1"
                  >
                    {report.exportLabel}
                  </Button>
                  <Button 
                    type="button" 
                    variant="secondary"
                    className="px-3"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
