interface PerfPanelProps {
  parentRenders: number;
  childRenders: number;
  lastRunTime: number;
  logs: string[];
}

export default function PerfPanel({
  parentRenders,
  childRenders,
  lastRunTime,
  logs,
}: PerfPanelProps) {
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 p-6 rounded-xl mt-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-white flex items-center">
          <svg className="w-5 h-5 mr-2 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Performance Metrics
        </h4>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Real-time</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-300 text-sm font-medium">Parent Renders</span>
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-2xl font-bold text-blue-400 font-mono">
            {parentRenders}
          </span>
        </div>
        
        <div className="bg-green-900/20 border border-green-500/30 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-300 text-sm font-medium">Child Renders</span>
            <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <span className="text-2xl font-bold text-green-400 font-mono">
            {childRenders}
          </span>
        </div>
        
        <div className="bg-yellow-900/20 border border-yellow-500/30 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-yellow-300 text-sm font-medium">Last Run Time</span>
            <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-2xl font-bold text-yellow-400 font-mono">
            {lastRunTime}ms
          </span>
        </div>
      </div>
      
      {logs.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-300 text-sm font-medium flex items-center">
              <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Activity Logs
            </span>
            <span className="text-xs text-gray-500 bg-gray-700 px-2 py-1 rounded">
              {logs.length} entries
            </span>
          </div>
          <div className="bg-black/30 border border-gray-700/50 p-4 rounded-lg max-h-32 overflow-y-auto">
            {logs.map((log, index) => (
              <div key={index} className="text-xs font-mono text-gray-300 mb-1 last:mb-0 flex items-center">
                <span className="text-gray-500 mr-2">[{index + 1}]</span>
                <span className="text-green-400">{log}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
