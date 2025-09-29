# React Memo Playbook

Demonstração prática de quando usar e não usar `useMemo` e `useCallback` em React.

## 🎯 Objetivo

Este projeto demonstra com exemplos práticos e medições de performance quando é apropriado usar `useMemo` e `useCallback`. Cada exemplo inclui contadores de render, medição de tempo de execução e explicações detalhadas sobre por que a otimização é ou não é necessária.

## 🚀 Tecnologias

- **Next.js 14** com App Router
- **TypeScript** para tipagem estática
- **Tailwind CSS** para estilização
- **ESLint + Prettier** para qualidade de código
- **react-syntax-highlighter** para exibição de código

## 📁 Estrutura

```
src/
├── app/
│   ├── layout.tsx          # Layout principal com navegação
│   ├── page.tsx            # Página inicial
│   ├── bad/page.tsx        # Exemplos ruins
│   └── good/page.tsx       # Exemplos corretos
├── components/
│   ├── Card.tsx            # Componente para exibir exemplos
│   ├── PerfPanel.tsx       # Painel de métricas de performance
│   └── ChildMemo.tsx       # Componente filho memoizado
├── hooks/
│   ├── useRenderCount.ts   # Hook para contar renders
│   ├── useStopwatch.ts     # Hook para medir tempo de execução
│   └── index.ts            # Exportações dos hooks
└── utils/
    └── perf.ts             # Utilitários de performance
```

## 🛠️ Como Executar

1. **Instalar dependências:**
```bash
npm install
```

2. **Executar em modo de desenvolvimento:**
```bash
npm run dev
```

3. **Acessar no navegador:**
```
http://localhost:3000
```

## 📊 Funcionalidades

### Hooks de Performance
- **useRenderCount()**: Conta quantas vezes um componente renderizou
- **useStopwatch()**: Mede tempo de execução de trechos de código

### Utilitários de Performance
- **trivialCalc()**: Cálculo simples (n * 2)
- **heavyCalc()**: Cálculo pesado (simulação com loop)
- **randomList()**: Gera lista de objetos para testes
- **expensiveFilter()**: Filtro caro para demonstração

### Componentes
- **Card**: Exibe exemplos com código, botões e métricas
- **PerfPanel**: Mostra contadores de render, tempo e logs
- **ChildMemo**: Componente filho memoizado para testes

## 📚 Exemplos Implementados

### ❌ Página /bad (useMemo Ruins)
1. **Memo Trivial Inútil**: useMemo em cálculos simples
2. **Memo em Lista Pequena**: useMemo em listas de 10 itens
3. **Overhead Desnecessário**: Custo da memoização > benefício
4. **Stale Closure**: useMemo com dependências incorretas

### ✅ Página /good (useMemo Corretos)
1. **Cálculo Simples sem Memo**: Operações triviais diretas
2. **Lista Grande + Filtro Caro**: useMemo para filtros pesados
3. **Objetos de Props Estáveis**: useMemo para objetos de props
4. **Cálculo Pesado com Memo**: useMemo para cálculos computacionalmente caros
5. **Hot Paths**: useMemo em caminhos críticos de performance

### ❌ Página /bad-callback (useCallback Ruins)
1. **Dependências Instáveis**: useCallback com dependências que mudam a cada render
2. **Objeto Instável**: useCallback com objetos recriados a cada render
3. **useCallback Desnecessário**: Overhead para funções simples
4. **Stale Closure**: useCallback com dependências incorretas
5. **Função Diferente**: useCallback que retorna nova função a cada render
6. **Dependências Desnecessárias**: useCallback com dependências não usadas

### ✅ Página /good-callback (useCallback Corretos)
1. **Dependências Estáveis**: useCallback com dependências corretas
2. **Componente Memoizado**: useCallback para componentes filhos memoizados
3. **Dependências Necessárias**: useCallback com dependências corretas
4. **Função Complexa**: useCallback para funções de callback complexas
5. **Objeto Estável**: useCallback com objetos estáveis (useMemo)
6. **Debounce**: useCallback para funções de debounce

## 🎨 Interface

- **Layout responsivo** com Tailwind CSS
- **Navegação clara** entre exemplos
- **Syntax highlighting** para código
- **Métricas de performance** em tempo real
- **Explicações detalhadas** para cada exemplo

## 📈 Métricas de Performance

Cada exemplo inclui:
- **Contador de renders** do componente pai e filho
- **Tempo de execução** do último run
- **Logs de atividade** para debugging
- **Comparação visual** entre abordagens

## 🧪 Scripts Disponíveis

- `npm run dev`: Executa o servidor de desenvolvimento
- `npm run build`: Gera build de produção
- `npm run start`: Executa o servidor de produção
- `npm run lint`: Executa o ESLint
- `npm run lint:fix`: Corrige problemas do ESLint automaticamente

## 📖 Aprendizado

Este projeto é ideal para:
- **Desenvolvedores React** que querem entender otimização
- **Estudantes** aprendendo sobre performance
- **Equipes** que precisam padronizar uso de hooks
- **Code reviews** e discussões sobre performance

## 🤝 Contribuição

Este é um projeto educacional. Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Adicionar novos exemplos
- Melhorar a documentação

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.