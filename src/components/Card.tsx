import { ReactNode } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import PerfPanel from './PerfPanel';

interface CardProps {
  title: string;
  description: string;
  code: string;
  onExecute: () => void;
  parentRenders: number;
  childRenders: number;
  lastRunTime: number;
  logs: string[];
  children?: ReactNode;
}

export default function Card({
  title,
  description,
  code,
  onExecute,
  parentRenders,
  childRenders,
  lastRunTime,
  logs,
  children,
}: CardProps) {
  return (
    <div className="group relative mb-8">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
      <div className="relative bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 hover:border-gray-600/50 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {title}
          </h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">Live</span>
          </div>
        </div>
        
        <p className="text-gray-300 mb-6 leading-relaxed text-lg">{description}</p>
        
        <div className="bg-black/50 border border-gray-700/50 p-6 rounded-xl mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-300 flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Código
            </h4>
            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">TypeScript</span>
          </div>
          <SyntaxHighlighter
            language="typescript"
            style={tomorrow}
            customStyle={{
              fontSize: '14px',
              borderRadius: '8px',
              background: 'transparent',
            }}
          >
            {code}
          </SyntaxHighlighter>
        </div>

        <div className="mb-6">
          <button
            onClick={onExecute}
            className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9-4V9a2 2 0 012-2h6a2 2 0 012 2v1.5M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2" />
            </svg>
            Executar
          </button>
        </div>

        {children}

        <PerfPanel
          parentRenders={parentRenders}
          childRenders={childRenders}
          lastRunTime={lastRunTime}
          logs={logs}
        />
      </div>
    </div>
  );
}
