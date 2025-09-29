'use client';

import { useState, useCallback, useMemo, useRef } from 'react';
import Card from '@/components/Card';
import ChildMemo from '@/components/ChildMemo';
import { useRenderCount, useStopwatch } from '@/hooks';
import { trivialCalc, heavyCalc, randomList, expensiveFilter } from '@/utils/perf';

export default function GoodCallbackPage() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [items, setItems] = useState(randomList(1000));
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const parentRenders = useRenderCount();
  const stopwatch = useStopwatch();
  const [logs, setLogs] = useState<string[]>([]);

  // Lista estável criada uma vez
  const stableItems = useRef(randomList(1000)).current;

  const addLog = (message: string) => {
    setLogs(prev => [...prev.slice(-4), `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // 1. useCallback com dependências estáveis + filho memoizado
  const stableCallback = useCallback(() => {
    setCount(c => c + 1);
    addLog('Callback estável executado');
  }, []); // ✅ Dependências vazias = estável

  // 2. useCallback com dependências corretas
  const nameCallback = useCallback(() => {
    setName('Updated');
    addLog('Callback com dependência correta executado');
  }, []); // ✅ Sem dependências desnecessárias

  // 3. useCallback para função passada para componente memoizado
  const itemCallback = useCallback((id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
    addLog(`Item ${id} removido`);
  }, []); // ✅ Estável, não depende de estado

  // 4. useCallback com dependências necessárias
  const filterCallback = useCallback(() => {
    const filtered = items.filter(item => 
      item.value.toString().includes(filter)
    );
    addLog(`Filtrados ${filtered.length} itens`);
    return filtered;
  }, [items, filter]); // ✅ Dependências corretas

  // 5. useCallback para função de callback complexa
  const complexCallback = useCallback((action: string, value: any) => {
    switch (action) {
      case 'increment':
        setCount(c => c + value);
        break;
      case 'setName':
        setName(value);
        break;
      case 'setPage':
        setPage(value);
        break;
    }
    addLog(`Ação ${action} executada com valor ${value}`);
  }, []); // ✅ Função estável para múltiplas ações

  // 6. useCallback com objeto estável
  const options = useMemo(() => ({
    page,
    pageSize,
  }), [page, pageSize]);

  const optionsCallback = useCallback(() => {
    addLog(`Página: ${options.page}, Tamanho: ${options.pageSize}`);
  }, [options]); // ✅ Dependência estável

  // 7. useCallback para debounce
  const debounceRef = useRef<NodeJS.Timeout>();
  const debouncedCallback = useCallback((value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      setFilter(value);
      addLog(`Filtro atualizado: ${value}`);
    }, 300);
  }, []); // ✅ Função estável para debounce

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-6">
            <span className="text-3xl">✅</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
              useCallback Corretos
            </h1>
            <p className="text-lg text-gray-300">
              Quando USAR useCallback
            </p>
          </div>
        </div>
        <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
          Estes exemplos mostram casos onde useCallback é benéfico e necessário.
          Observe como essas práticas melhoram a performance e evitam re-renderizações desnecessárias.
        </p>
      </div>

      <Card
        title="1. useCallback com Dependências Estáveis + Filho Memoizado"
        description="useCallback com dependências estáveis permite que componentes filhos memoizados evitem re-renderizações desnecessárias."
        code={`// ✅ Bom - Callback estável
const handleClick = useCallback(() => {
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
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Filho Memoizado com Callback Estável</h4>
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
        title="2. useCallback com Dependências Corretas"
        description="useCallback com apenas as dependências necessárias evita re-criações desnecessárias da função."
        code={`// ✅ Bom - Apenas dependências necessárias
const handleNameUpdate = useCallback(() => {
  setName('Updated');
}, []); // Sem dependências desnecessárias

// ❌ Ruim - Dependências desnecessárias
const handleNameUpdate = useCallback(() => {
  setName('Updated');
}, [count, items]); // Dependências não usadas`}
        onExecute={() => {
          addLog('Testando callback com dependências corretas');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Callback com Dependências Corretas</h4>
          <button
            onClick={nameCallback}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Update Name
          </button>
          <p className="text-green-600 mt-2">Name: {name}</p>
          <p className="text-xs text-green-700 mt-2">
            Este callback só é recriado quando necessário
          </p>
        </div>
      </Card>

      <Card
        title="3. useCallback para Função Passada para Componente Memoizado"
        description="useCallback é essencial quando a função é passada como prop para componentes memoizados."
        code={`// ✅ Bom - Função estável para componente memoizado
const handleRemoveItem = useCallback((id: number) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []); // Estável, não depende de estado

// Componente memoizado que recebe a função
const MemoizedItemList = memo(ItemList);`}
        onExecute={() => {
          addLog('Testando callback para componente memoizado');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Callback para Componente Memoizado</h4>
          <p className="text-green-600 mb-4">Itens: {items.length}</p>
          <button
            onClick={() => itemCallback(0)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Remover Primeiro Item
          </button>
          <p className="text-xs text-green-700 mt-2">
            Esta função é estável e pode ser passada para componentes memoizados
          </p>
        </div>
      </Card>

      <Card
        title="4. useCallback com Dependências Necessárias"
        description="useCallback com dependências corretas garante que a função sempre tenha acesso aos valores mais recentes."
        code={`// ✅ Bom - Dependências corretas
const handleFilter = useCallback(() => {
  const filtered = items.filter(item => 
    item.value.toString().includes(filter)
  );
  return filtered;
}, [items, filter]); // Dependências corretas

// ❌ Ruim - Dependências incorretas
const handleFilter = useCallback(() => {
  const filtered = items.filter(item => 
    item.value.toString().includes(filter)
  );
  return filtered;
}, []); // Stale closure!`}
        onExecute={() => {
          setFilter('5');
          addLog('Testando callback com dependências necessárias');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Callback com Dependências Necessárias</h4>
          <p className="text-green-600 mb-4">Filtro: {filter}</p>
          <button
            onClick={filterCallback}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Aplicar Filtro
          </button>
          <p className="text-xs text-green-700 mt-2">
            Este callback sempre tem acesso aos valores mais recentes
          </p>
        </div>
      </Card>

      <Card
        title="5. useCallback para Função de Callback Complexa"
        description="useCallback é útil para funções que são passadas como callbacks e precisam ser estáveis."
        code={`// ✅ Bom - Função estável para múltiplas ações
const handleAction = useCallback((action: string, value: any) => {
  switch (action) {
    case 'increment':
      setCount(c => c + value);
      break;
    case 'setName':
      setName(value);
      break;
  }
}, []); // Função estável para múltiplas ações`}
        onExecute={() => {
          addLog('Testando callback complexo');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Callback Complexo</h4>
          <div className="space-x-2">
            <button
              onClick={() => complexCallback('increment', 1)}
              className="bg-green-500 text-white px-3 py-1 rounded text-sm"
            >
              +1
            </button>
            <button
              onClick={() => complexCallback('setName', 'Test')}
              className="bg-green-500 text-white px-3 py-1 rounded text-sm"
            >
              Set Name
            </button>
            <button
              onClick={() => complexCallback('setPage', 2)}
              className="bg-green-500 text-white px-3 py-1 rounded text-sm"
            >
              Set Page
            </button>
          </div>
          <p className="text-xs text-green-700 mt-2">
            Esta função é estável e pode ser reutilizada para múltiplas ações
          </p>
        </div>
      </Card>

      <Card
        title="6. useCallback com Objeto Estável"
        description="useCallback com objetos estáveis (criados com useMemo) evita re-criações desnecessárias."
        code={`// ✅ Bom - Objeto estável
const options = useMemo(() => ({
  page,
  pageSize
}), [page, pageSize]);

const handleOptions = useCallback(() => {
  console.log(options);
}, [options]); // Dependência estável

// ❌ Ruim - Objeto instável
const handleOptions = useCallback(() => {
  console.log({ page, pageSize });
}, [page, pageSize]); // Nova referência a cada render`}
        onExecute={() => {
          setPage(2);
          setPageSize(20);
          addLog('Testando callback com objeto estável');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Callback com Objeto Estável</h4>
          <p className="text-green-600 mb-4">Page: {page}, Size: {pageSize}</p>
          <button
            onClick={optionsCallback}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Log Options
          </button>
          <p className="text-xs text-green-700 mt-2">
            Este callback usa um objeto estável criado com useMemo
          </p>
        </div>
      </Card>

      <Card
        title="7. useCallback para Debounce"
        description="useCallback é essencial para funções de debounce que precisam ser estáveis para funcionar corretamente."
        code={`// ✅ Bom - Debounce estável
const debounceRef = useRef<NodeJS.Timeout>();
const debouncedCallback = useCallback((value: string) => {
  if (debounceRef.current) {
    clearTimeout(debounceRef.current);
  }
  debounceRef.current = setTimeout(() => {
    setFilter(value);
  }, 300);
}, []); // Função estável para debounce`}
        onExecute={() => {
          addLog('Testando callback de debounce');
        }}
        parentRenders={parentRenders}
        childRenders={0}
        lastRunTime={stopwatch.getElapsedTime()}
        logs={logs}
      >
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Callback de Debounce</h4>
          <input
            type="text"
            placeholder="Digite para testar debounce..."
            onChange={(e) => debouncedCallback(e.target.value)}
            className="border border-green-300 rounded px-3 py-2 w-full"
          />
          <p className="text-xs text-green-700 mt-2">
            Este callback é estável e funciona corretamente com debounce
          </p>
        </div>
      </Card>
    </div>
  );
}
