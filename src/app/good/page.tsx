'use client';

import { useState, useMemo, useCallback, useRef } from 'react';
import Card from '@/components/Card';
import ChildMemo from '@/components/ChildMemo';
import { useRenderCount, useStopwatch } from '@/hooks';
import { trivialCalc, heavyCalc, randomList, expensiveFilter } from '@/utils/perf';

export default function GoodPage() {
  const [count, setCount] = useState(0);
  const [threshold, setThreshold] = useState(500);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const parentRenders = useRenderCount();
  const stopwatch = useStopwatch();
  const [logs, setLogs] = useState<string[]>([]);

  // Lista grande criada uma vez (ref estável)
  const bigListRef = useRef(randomList(1000));
  const bigList = bigListRef.current;

  const addLog = (message: string) => {
    setLogs(prev => [...prev.slice(-4), `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // 1. Cálculo simples sem memo (correto)
  const simpleResult = trivialCalc(count);

  // 2. useCallback com dependências estáveis + filho memoizado
  const stableCallback = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback estável executado');
  }, []); // Dependências vazias = estável

  // 3. Lista grande + filtro caro com memo (correto)
  const expensiveFiltered = useMemo(() => {
    stopwatch.start();
    const result = expensiveFilter(bigList, threshold, 2_000_000);
    stopwatch.stop();
    addLog(`Filtro caro executado: ${result.length} itens`);
    return result;
  }, [bigList, threshold]);

  const expensiveFilteredDirect = expensiveFilter(bigList, threshold, 2_000_000);

  // 4. Objetos de props estáveis
  const stableOptions = useMemo(() => ({
    page,
    pageSize,
  }), [page, pageSize]);

  const stableOptionsDirect = { page, pageSize };

  // 5. Cálculo pesado com memo (correto)
  const heavyResult = useMemo(() => {
    stopwatch.start();
    const result = heavyCalc(count, 3_000_000);
    stopwatch.stop();
    addLog(`Cálculo pesado executado: ${result}`);
    return result;
  }, [count]);

  const heavyResultDirect = heavyCalc(count, 3_000_000);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-6">
            <span className="text-3xl">✅</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
              Exemplos Corretos
            </h1>
            <p className="text-lg text-gray-300">
              Quando USAR useMemo/useCallback
            </p>
          </div>
        </div>
        <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
          Estes exemplos mostram casos onde a otimização é benéfica. Observe a
          redução de renders e melhoria na performance para entender quando
          essas práticas são realmente necessárias.
        </p>
      </div>

      <Card
        title="1. Cálculo Simples sem Memo (Correto)"
        description="Para cálculos triviais, é mais eficiente não usar useMemo. O overhead da memoização é maior que o benefício."
        code={`// ✅ Bom - Cálculo direto para operações simples
const result = trivialCalc(count);

// ❌ Ruim - Memo desnecessário
const result = useMemo(() => trivialCalc(count), [count]);`}
        onExecute={() => {
          setCount(c => c + 1);
          addLog('Count atualizado');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded">
          <h4 className="font-semibold text-green-800">Resultado Direto (Eficiente)</h4>
          <p className="text-green-600 text-lg">Resultado: {simpleResult}</p>
          <p className="text-sm text-green-700 mt-2">
            Sem overhead de memoização para cálculos simples
          </p>
        </div>
      </Card>

      <Card
        title="2. useCallback com Dependências Estáveis + Filho Memoizado"
        description="useCallback com dependências estáveis permite que componentes filhos memoizados evitem re-renderizações desnecessárias."
        code={`// ✅ Bom - Callback estável
const onIncrement = useCallback(() => {
  setCount(c => c + 1);
}, []); // Dependências vazias = estável

// Filho memoizado que não re-renderiza desnecessariamente
const MemoizedChild = memo(ChildComponent);`}
        onExecute={() => {
          addLog('Testando callback estável');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded">
          <h4 className="font-semibold text-green-800">Filho Memoizado com Callback Estável</h4>
          <ChildMemo
            onIncrement={stableCallback}
            count={count}
            name="Child Memoizado"
          />
          <p className="text-sm text-green-700 mt-2">
            Este componente filho não re-renderiza quando o pai renderiza, pois recebe props estáveis
          </p>
        </div>
      </Card>

      <Card
        title="3. Lista Grande + Filtro Caro com Memo (Correto)"
        description="Para listas grandes com filtros caros, useMemo é essencial para evitar recálculos desnecessários."
        code={`// ✅ Bom - Memo para filtro caro em lista grande
const filtered = useMemo(() => 
  expensiveFilter(bigList, threshold), 
  [bigList, threshold]
);

// Lista criada uma vez (ref estável)
const bigList = useRef(randomList(1000)).current;`}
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
          <div className="bg-green-50 p-3 rounded">
            <h4 className="font-semibold text-green-800">Com useMemo (bom)</h4>
            <p className="text-green-600">Itens filtrados: {expensiveFiltered.length}</p>
            <p className="text-xs text-green-700">Evita recálculo desnecessário</p>
          </div>
          <div className="bg-red-50 p-3 rounded">
            <h4 className="font-semibold text-red-800">Sem useMemo (ruim)</h4>
            <p className="text-red-600">Itens filtrados: {expensiveFilteredDirect.length}</p>
            <p className="text-xs text-red-700">Recalcula a cada render</p>
          </div>
        </div>
      </Card>

      <Card
        title="4. Objetos de Props Estáveis"
        description="useMemo para objetos de props evita que componentes filhos memoizados re-renderizem desnecessariamente."
        code={`// ✅ Bom - Objeto estável
const options = useMemo(() => ({
  page,
  pageSize
}), [page, pageSize]);

// ❌ Ruim - Objeto inline (recriado a cada render)
const options = { page, pageSize };`}
        onExecute={() => {
          setPage(Math.floor(Math.random() * 10) + 1);
          setPageSize(Math.floor(Math.random() * 20) + 5);
          addLog('Página e tamanho atualizados');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-green-50 p-3 rounded">
            <h4 className="font-semibold text-green-800">Objeto Estável (bom)</h4>
            <p className="text-green-600">Page: {stableOptions.page}, Size: {stableOptions.pageSize}</p>
            <p className="text-xs text-green-700">Referência estável</p>
          </div>
          <div className="bg-red-50 p-3 rounded">
            <h4 className="font-semibold text-red-800">Objeto Inline (ruim)</h4>
            <p className="text-red-600">Page: {stableOptionsDirect.page}, Size: {stableOptionsDirect.pageSize}</p>
            <p className="text-xs text-red-700">Nova referência a cada render</p>
          </div>
        </div>
      </Card>

      <Card
        title="5. Cálculo Pesado com Memo (Correto)"
        description="Para cálculos computacionalmente caros, useMemo é essencial para evitar bloqueios na UI."
        code={`// ✅ Bom - Memo para cálculo pesado
const result = useMemo(() => {
  return heavyCalc(count, 3_000_000);
}, [count]);

// ❌ Ruim - Cálculo direto (bloqueia UI)
const result = heavyCalc(count, 3_000_000);`}
        onExecute={() => {
          setCount(c => c + 1);
          addLog('Count atualizado para cálculo pesado');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-green-50 p-3 rounded">
            <h4 className="font-semibold text-green-800">Com useMemo (bom)</h4>
            <p className="text-green-600">Resultado: {heavyResult}</p>
            <p className="text-xs text-green-700">Evita recálculo desnecessário</p>
          </div>
          <div className="bg-red-50 p-3 rounded">
            <h4 className="font-semibold text-red-800">Sem useMemo (ruim)</h4>
            <p className="text-red-600">Resultado: {heavyResultDirect}</p>
            <p className="text-xs text-red-700">Recalcula a cada render</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
