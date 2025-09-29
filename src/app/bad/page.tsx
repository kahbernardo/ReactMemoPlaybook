'use client';

import { useState, useMemo, useCallback } from 'react';
import Card from '@/components/Card';
import ChildMemo from '@/components/ChildMemo';
import { useRenderCount, useStopwatch } from '@/hooks';
import { trivialCalc, heavyCalc, randomList, expensiveFilter } from '@/utils/perf';

export default function BadPage() {
  const [count, setCount] = useState(0);
  const [threshold, setThreshold] = useState(500);
  const [unstableObject, setUnstableObject] = useState({ value: 0 });
  const [bigList] = useState(() => randomList(10));

  const parentRenders = useRenderCount();
  const stopwatch = useStopwatch();
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev.slice(-4), `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // 1. Memo trivial inútil
  const trivialMemoResult = useMemo(() => {
    stopwatch.start();
    const result = trivialCalc(count);
    stopwatch.stop();
    addLog(`Memo trivial executado: ${result}`);
    return result;
  }, [count]);

  const trivialDirectResult = trivialCalc(count);

  // 2. useCallback com dependências instáveis
  const unstableCallback = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback instável executado');
  }, [Date.now()]); // Dependência instável!

  const unstableCallbackWithObject = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback com objeto instável executado');
  }, [unstableObject]); // Objeto recriado a cada render

  // 3. Memo em lista pequena
  const smallListFiltered = useMemo(() => {
    stopwatch.start();
    const result = expensiveFilter(bigList, threshold, 100_000);
    stopwatch.stop();
    addLog(`Filtro em lista pequena: ${result.length} itens`);
    return result;
  }, [bigList, threshold]);

  const smallListDirect = expensiveFilter(bigList, threshold, 100_000);

  // 4. Stale closure
  const [staleCount, setStaleCount] = useState(0);
  const staleCallback = useCallback(() => {
    setStaleCount(staleCount + 1); // Bug: não usa função de atualização
    addLog(`Stale closure: count = ${staleCount}`);
  }, []); // Dependências vazias causam stale closure

  const correctCallback = useCallback(() => {
    setStaleCount(c => c + 1); // Correto: usa função de atualização
    addLog('Callback correto executado');
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mr-6">
            <span className="text-3xl">❌</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Exemplos Ruins
            </h1>
            <p className="text-lg text-gray-300">
              Quando NÃO usar useMemo/useCallback
            </p>
          </div>
        </div>
        <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
          Estes exemplos mostram casos onde a otimização é desnecessária ou
          prejudicial. Observe os contadores de render e tempos de execução para
          entender o impacto negativo dessas práticas.
        </p>
      </div>

      <Card
        title="1. Memo Trivial Inútil"
        description="useMemo em cálculos simples adiciona overhead desnecessário. O custo da memoização é maior que o custo do recálculo."
        code={`// ❌ Ruim - Memo desnecessário
const result = useMemo(() => trivialCalc(count), [count]);

// ✅ Bom - Cálculo direto
const result = trivialCalc(count);`}
        onExecute={() => {
          setCount(c => c + 1);
          addLog('Estado atualizado');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-red-50 p-3 rounded">
            <h4 className="font-semibold text-red-800">Com useMemo (ruim)</h4>
            <p className="text-red-600">Resultado: {trivialMemoResult}</p>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <h4 className="font-semibold text-green-800">Sem useMemo (bom)</h4>
            <p className="text-green-600">Resultado: {trivialDirectResult}</p>
          </div>
        </div>
      </Card>

      <Card
        title="2. useCallback com Dependências Instáveis"
        description="useCallback com dependências que mudam a cada render causa re-renderização constante do componente filho memoizado."
        code={`// ❌ Ruim - Dependência instável
const onIncrement = useCallback(() => {
  setCount(c => c + 1);
}, [Date.now()]); // Muda a cada render!

// ❌ Ruim - Objeto instável
const onIncrement = useCallback(() => {
  setCount(c => c + 1);
}, [unstableObject]); // Objeto recriado a cada render`}
        onExecute={() => {
          setUnstableObject({ value: Math.random() });
          addLog('Objeto instável atualizado');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Callback Instável</h4>
            <ChildMemo
              onIncrement={unstableCallback}
              count={count}
              name="Child com callback instável"
            />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Callback com Objeto Instável</h4>
            <ChildMemo
              onIncrement={unstableCallbackWithObject}
              count={count}
              name="Child com objeto instável"
            />
          </div>
        </div>
      </Card>

      <Card
        title="3. Memo em Lista Pequena"
        description="useMemo em listas pequenas (10 itens) é desnecessário. O custo da memoização supera o benefício."
        code={`// ❌ Ruim - Memo em lista pequena
const filtered = useMemo(() => 
  expensiveFilter(smallList, threshold), 
  [smallList, threshold]
);

// ✅ Bom - Filtro direto
const filtered = expensiveFilter(smallList, threshold);`}
        onExecute={() => {
          setThreshold(Math.random() * 1000);
          addLog('Threshold atualizado');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-red-50 p-3 rounded">
            <h4 className="font-semibold text-red-800">Com useMemo (ruim)</h4>
            <p className="text-red-600">Itens filtrados: {smallListFiltered.length}</p>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <h4 className="font-semibold text-green-800">Sem useMemo (bom)</h4>
            <p className="text-green-600">Itens filtrados: {smallListDirect.length}</p>
          </div>
        </div>
      </Card>

      <Card
        title="4. Stale Closure e Complexidade"
        description="useCallback sem dependências corretas causa bugs sutis com closures obsoletos."
        code={`// ❌ Ruim - Stale closure
const handleClick = useCallback(() => {
  setCount(count + 1); // Usa valor obsoleto
}, []); // Dependências vazias

// ✅ Bom - Função de atualização
const handleClick = useCallback(() => {
  setCount(c => c + 1); // Sempre usa valor atual
}, []);`}
        onExecute={() => {
          addLog('Testando callbacks');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-red-50 p-3 rounded">
            <h4 className="font-semibold text-red-800">Stale Closure (ruim)</h4>
            <p className="text-red-600">Count: {staleCount}</p>
            <button
              onClick={staleCallback}
              className="mt-2 bg-red-500 text-white px-3 py-1 rounded text-sm"
            >
              Increment (Stale)
            </button>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <h4 className="font-semibold text-green-800">Correto (bom)</h4>
            <p className="text-green-600">Count: {staleCount}</p>
            <button
              onClick={correctCallback}
              className="mt-2 bg-green-500 text-white px-3 py-1 rounded text-sm"
            >
              Increment (Correto)
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
