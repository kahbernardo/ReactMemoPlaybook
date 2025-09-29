import { memo } from 'react';

interface ChildMemoProps {
  onIncrement: () => void;
  count: number;
  name?: string;
}

function ChildMemo({ onIncrement, count, name = 'Child' }: ChildMemoProps) {
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 p-4 rounded-xl backdrop-blur-xl">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-white">{name}</h4>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Memoized</span>
        </div>
      </div>
      <p className="text-gray-300 mb-3">Count: <span className="font-mono text-blue-400">{count}</span></p>
      <button
        onClick={onIncrement}
        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
      >
        Increment
      </button>
    </div>
  );
}

export default memo(ChildMemo);
