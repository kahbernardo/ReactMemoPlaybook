import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6">
          <span className="text-3xl">⚡</span>
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-6">
          React Memo Playbook
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Demonstração prática de quando usar e não usar{' '}
          <code className="bg-gray-800 text-blue-300 px-3 py-1 rounded-lg font-mono text-lg">useMemo</code> e{' '}
          <code className="bg-gray-800 text-purple-300 px-3 py-1 rounded-lg font-mono text-lg">useCallback</code> em
          React
        </p>
        <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Performance Monitoring</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>Real-time Metrics</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>Interactive Examples</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-gray-900/80 backdrop-blur-xl border border-red-500/20 rounded-2xl p-8 hover:border-red-500/40 transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                <span className="text-2xl">❌</span>
              </div>
              <h2 className="text-2xl font-bold text-red-400">
                useMemo Ruins
              </h2>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Casos onde <code className="bg-red-900/30 text-red-300 px-2 py-1 rounded font-mono">useMemo</code> é
              desnecessário ou prejudicial:
            </p>
            <ul className="text-gray-400 space-y-3 mb-8">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Memoização de cálculos triviais
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Memoização de listas pequenas
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Overhead desnecessário
              </li>
            </ul>
            <Link
              href="/bad"
              className="inline-flex items-center bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
            >
              Ver useMemo Ruins
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-gray-900/80 backdrop-blur-xl border border-green-500/20 rounded-2xl p-8 hover:border-green-500/40 transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-4">
                <span className="text-2xl">✅</span>
              </div>
              <h2 className="text-2xl font-bold text-green-400">
                useMemo Corretos
              </h2>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Casos onde <code className="bg-green-900/30 text-green-300 px-2 py-1 rounded font-mono">useMemo</code> é
              benéfico:
            </p>
            <ul className="text-gray-400 space-y-3 mb-8">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Cálculos pesados em hot paths
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Filtros caros em listas grandes
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Objetos de props estáveis
              </li>
            </ul>
            <Link
              href="/good"
              className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105"
            >
              Ver useMemo Corretos
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-gray-900/80 backdrop-blur-xl border border-orange-500/20 rounded-2xl p-8 hover:border-orange-500/40 transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-4">
                <span className="text-2xl">❌</span>
              </div>
              <h2 className="text-2xl font-bold text-orange-400">
                useCallback Ruins
              </h2>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Casos onde <code className="bg-orange-900/30 text-orange-300 px-2 py-1 rounded font-mono">useCallback</code> é
              desnecessário ou prejudicial:
            </p>
            <ul className="text-gray-400 space-y-3 mb-8">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Dependências instáveis
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Stale closures
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Overhead desnecessário
              </li>
            </ul>
            <Link
              href="/bad-callback"
              className="inline-flex items-center bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
            >
              Ver useCallback Ruins
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-gray-900/80 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8 hover:border-blue-500/40 transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4">
                <span className="text-2xl">✅</span>
              </div>
              <h2 className="text-2xl font-bold text-blue-400">
                useCallback Corretos
              </h2>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Casos onde <code className="bg-blue-900/30 text-blue-300 px-2 py-1 rounded font-mono">useCallback</code> é
              benéfico:
            </p>
            <ul className="text-gray-400 space-y-3 mb-8">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Dependências estáveis
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Componentes memoizados
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Funções de callback
              </li>
            </ul>
            <Link
              href="/good-callback"
              className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
            >
              Ver useCallback Corretos
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-25"></div>
        <div className="relative bg-gray-900/80 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-400">
              Objetivo do Projeto
            </h3>
          </div>
          <p className="text-gray-300 leading-relaxed text-lg">
            Este projeto demonstra com exemplos práticos e medições de performance
            quando é apropriado usar <code className="bg-blue-900/30 text-blue-300 px-2 py-1 rounded font-mono">useMemo</code> e{' '}
            <code className="bg-purple-900/30 text-purple-300 px-2 py-1 rounded font-mono">useCallback</code>. Cada exemplo
            inclui contadores de render, medição de tempo de execução e explicações
            detalhadas sobre por que a otimização é ou não é necessária.
          </p>
        </div>
      </div>
    </div>
  );
}