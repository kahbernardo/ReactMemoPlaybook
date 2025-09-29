'use client';

import { useState, useCallback, useMemo } from 'react';
import Card from '@/components/Card';
import ChildMemo from '@/components/ChildMemo';
import { useRenderCount, useStopwatch } from '@/hooks';
import { trivialCalc, heavyCalc, randomList, expensiveFilter } from '@/utils/perf';

export default function BadCallbackPage() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [items, setItems] = useState(randomList(100));
  const [filter, setFilter] = useState('');

  const parentRenders = useRenderCount();
  const stopwatch = useStopwatch();
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev.slice(-4), `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // 1. useCallback com dependências instáveis
  const badCallback1 = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback com dependência instável executado');
  }, [Date.now()]); // ❌ Dependência que muda a cada render

  // 2. useCallback com objeto instável
  const badCallback2 = useCallback(() => {
    setName('Updated');
    addLog('Callback com objeto instável executado');
  }, [{ timestamp: Date.now() }]); // ❌ Objeto recriado a cada render

  // 3. useCallback desnecessário para função simples
  const badCallback3 = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback desnecessário executado');
  }, []); // ❌ Função simples que não precisa de memoização

  // 4. useCallback com dependências incorretas (stale closure)
  const badCallback4 = useCallback(() => {
    setCount(count + 1); // ❌ Usa valor obsoleto
    addLog(`Stale closure: count = ${count}`);
  }, []); // ❌ Dependências vazias causam stale closure

  // 5. useCallback que retorna função diferente a cada render
  const badCallback5 = useCallback(() => {
    return () => {
      setCount(c => c + 1);
      addLog('Callback que retorna função executado');
    };
  }, [count]); // ❌ Retorna nova função a cada mudança

  // 6. useCallback com dependências desnecessárias
  const badCallback6 = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback com dependências desnecessárias executado');
  }, [name, items, filter]); // ❌ Dependências que não são usadas

  // Versões corretas para comparação
  const goodCallback1 = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback correto executado');
  }, []); // ✅ Sem dependências desnecessárias

  const goodCallback2 = useCallback(() => {
    setName('Updated');
    addLog('Callback com dependência estável executado');
  }, []); // ✅ Dependências estáveis

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mr-6">
            <span className="text-3xl">❌</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent mb-2">
              useCallback Ruins
            </h1>
            <p className="text-lg text-gray-300">
              Quando NÃO usar useCallback
            </p>
          </div>
        </div>
        <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
          Estes exemplos mostram casos onde useCallback é desnecessário ou prejudicial.
          Observe como essas práticas causam re-renderizações desnecessárias e problemas de performance.
        </p>
      </div>

      <Card
        title="1. useCallback com Dependências Instáveis"
        description="useCallback com dependências que mudam a cada render (como Date.now()) causa re-criação constante da função, anulando o benefício da memoização."
        code={`// ❌ Ruim - Dependência instável
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, [Date.now()]); // Muda a cada render!

// ✅ Bom - Sem dependências desnecessárias
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []);`}
        onExecute={() => {
          addLog('Testando callback com dependência instável');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-red-50 p-4 rounded-lg">
            <h4 className="font-semibold text-red-800 mb-2">Callback Instável (ruim)</h4>
            <ChildMemo
              onIncrement={badCallback1}
              count={count}
              name="Child com callback instável"
            />
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Callback Estável (bom)</h4>
            <ChildMemo
              onIncrement={goodCallback1}
              count={count}
              name="Child com callback estável"
            />
          </div>
        </div>
      </Card>

      <Card
        title="2. useCallback com Objeto Instável"
        description="useCallback com objetos recriados a cada render causa re-criação constante da função, tornando a memoização inútil."
        code={`// ❌ Ruim - Objeto instável
const handleUpdate = useCallback(() => {
  setName('Updated');
}, [{ timestamp: Date.now() }]); // Objeto recriado a cada render

// ✅ Bom - Dependências estáveis
const handleUpdate = useCallback(() => {
  setName('Updated');
}, []);`}
        onExecute={() => {
          addLog('Testando callback com objeto instável');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-red-50 p-4 rounded-lg">
            <h4 className="font-semibold text-red-800 mb-2">Callback com Objeto Instável (ruim)</h4>
            <button
              onClick={badCallback2}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Update Name (Instável)
            </button>
            <p className="text-red-600 mt-2">Name: {name}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Callback Estável (bom)</h4>
            <button
              onClick={goodCallback2}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Update Name (Estável)
            </button>
            <p className="text-green-600 mt-2">Name: {name}</p>
          </div>
        </div>
      </Card>

      <Card
        title="3. useCallback Desnecessário para Função Simples"
        description="useCallback em funções simples que não são passadas como props para componentes memoizados é desnecessário e adiciona overhead."
        code={`// ❌ Ruim - useCallback desnecessário
const handleSimpleClick = useCallback(() => {
  setCount(c => c + 1);
}, []); // Overhead desnecessário

// ✅ Bom - Função direta
const handleSimpleClick = () => {
  setCount(c => c + 1);
};`}
        onExecute={() => {
          addLog('Testando callback desnecessário');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h4 className="font-semibold text-yellow-800 mb-2">useCallback Desnecessário</h4>
          <p className="text-yellow-700 mb-4">
            Para funções simples que não são passadas para componentes memoizados,
            useCallback adiciona overhead sem benefício.
          </p>
          <button
            onClick={badCallback3}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Click (useCallback desnecessário)
          </button>
        </div>
      </Card>

      <Card
        title="4. Stale Closure com useCallback"
        description="useCallback com dependências incorretas causa stale closures, onde a função usa valores obsoletos do estado."
        code={`// ❌ Ruim - Stale closure
const handleStaleClick = useCallback(() => {
  setCount(count + 1); // Usa valor obsoleto
}, []); // Dependências vazias

// ✅ Bom - Função de atualização
const handleStaleClick = useCallback(() => {
  setCount(c => c + 1); // Sempre usa valor atual
}, []);`}
        onExecute={() => {
          addLog('Testando stale closure');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-red-50 p-4 rounded-lg">
          <h4 className="font-semibold text-red-800 mb-2">Stale Closure (ruim)</h4>
          <p className="text-red-600 mb-4">Count: {count}</p>
          <button
            onClick={badCallback4}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Increment (Stale)
          </button>
          <p className="text-xs text-red-500 mt-2">
            Este callback usa o valor obsoleto de count
          </p>
        </div>
      </Card>

      <Card
        title="5. useCallback que Retorna Função Diferente"
        description="useCallback que retorna uma nova função a cada render anula completamente o benefício da memoização."
        code={`// ❌ Ruim - Retorna nova função
const getHandler = useCallback(() => {
  return () => setCount(c => c + 1);
}, [count]); // Nova função a cada mudança

// ✅ Bom - Função estável
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []);`}
        onExecute={() => {
          addLog('Testando callback que retorna função');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-red-50 p-4 rounded-lg">
          <h4 className="font-semibold text-red-800 mb-2">Callback que Retorna Função (ruim)</h4>
          <p className="text-red-600 mb-4">Count: {count}</p>
          <button
            onClick={badCallback5()}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Click (Nova função a cada render)
          </button>
          <p className="text-xs text-red-500 mt-2">
            Este callback retorna uma nova função a cada render
          </p>
        </div>
      </Card>

      <Card
        title="6. useCallback com Dependências Desnecessárias"
        description="useCallback com dependências que não são usadas na função causa re-criação desnecessária da função."
        code={`// ❌ Ruim - Dependências desnecessárias
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, [name, items, filter]); // Dependências não usadas

// ✅ Bom - Apenas dependências necessárias
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []);`}
        onExecute={() => {
          setName('Test');
          setItems(randomList(50));
          setFilter('test');
          addLog('Atualizando dependências desnecessárias');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-red-50 p-4 rounded-lg">
          <h4 className="font-semibold text-red-800 mb-2">Callback com Dependências Desnecessárias (ruim)</h4>
          <p className="text-red-600 mb-4">Count: {count}</p>
          <button
            onClick={badCallback6}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Click (Dependências desnecessárias)
          </button>
          <p className="text-xs text-red-500 mt-2">
            Este callback tem dependências que não são usadas
          </p>
        </div>
      </Card>
    </div>
  );
}
