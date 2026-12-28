# To Do List - Next.js e Testes Unitários

## Sobre o projeto

Projeto educacional desenvolvido durante o curso de Front-end da EBAC. A aplicação usa uma lista de tarefas para praticar a divisão de responsabilidades entre componentes, a tipagem de dados com TypeScript e a atualização imutável de estado em React. Os testes verificam tanto o comportamento de cada parte quanto a integração entre o formulário, a lista e o contador.

## Funcionalidades

- Exibe três tarefas iniciais — “Ir no Mercado”, “Pagar conta energia” e “Levar cachorro no vet”.
- Permite adicionar tarefas pelo formulário e limpa o campo após um envio válido.
- Remove espaços nas extremidades da descrição e rejeita entradas vazias ou compostas apenas por espaços.
- Atualiza a lista e o total de tarefas a cada inclusão.
- Exibe a mensagem “Nenhuma tarefa cadastrada.” quando o componente de lista recebe um array vazio.
- Adapta o layout a telas menores e respeita a preferência do sistema por tema claro ou escuro.

## Tecnologias utilizadas

- **Aplicação** — Next.js 15 com App Router, React 19 e TypeScript.
- **Estilos** — CSS Modules e CSS global.
- **Testes** — Jest, React Testing Library, jest-dom e jsdom.
- **Desenvolvimento** — Node.js, npm, Turbopack, ESLint e Git.

## Arquitetura

A página `src/app/page.tsx` é um **Server Component** síncrono. Ela importa os dados simulados de `src/data/tarefas.ts` e passa o array `tarefasIniciais` ao `GerenciadorTarefas` pela prop `tarefas`. Cada objeto do tipo `Tarefa` contém um `id` e um `texto`, ambos do tipo `string`.

O **Client Component** `GerenciadorTarefas` define a fronteira do código interativo com a diretiva `"use client"`. Ele usa a prop recebida para inicializar a lista com `useState`. Os componentes que importa fazem parte da mesma árvore cliente.

1. `NovaTarefa` controla o valor do campo com estado local. Ao enviar o formulário, aplica `trim()` e chama a função recebida pela prop `onAdicionar` se a descrição for válida.
2. `GerenciadorTarefas` valida a descrição novamente, gera um identificador com `crypto.randomUUID()` e cria um novo array com as tarefas anteriores e a nova tarefa.
3. `ListaTarefas` recebe a lista atualizada por props e usa `map()` para renderizar os itens, com o `id` como chave.
4. O hook personalizado `useContadorDeTarefas` retorna `tarefas.length`. Como o total deriva da lista, ele acompanha as atualizações sem estado adicional ou `useEffect`.

## Estrutura do projeto

```text
.
├── __tests__/
│   ├── ListaTarefas.test.tsx
│   ├── NovaTarefa.test.tsx
│   ├── page.test.tsx
│   └── useContadorDeTarefas.test.ts
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── globals.css.d.ts
│   │   ├── layout.tsx
│   │   ├── page.module.css
│   │   └── page.tsx
│   ├── components/
│   │   ├── GerenciadorTarefas.tsx
│   │   ├── ListaTarefas.tsx
│   │   ├── NovaTarefa.tsx
│   │   └── tarefas.module.css
│   ├── data/tarefas.ts
│   ├── hooks/useContadorDeTarefas.ts
│   └── types/Tarefa.ts
├── eslint.config.mjs
├── jest.config.ts
├── jest.setup.ts
├── next.config.ts
├── package-lock.json
├── package.json
└── tsconfig.json
```

## Instalação e execução

Instale o Git, uma versão do Node.js compatível com o Next.js 15 e o npm. Substitua `<URL_DO_REPOSITORIO>` pelo endereço de clonagem do projeto.

```bash
git clone <URL_DO_REPOSITORIO> todo-nextjs-testes
cd todo-nextjs-testes
npm ci
npm run dev
```

O comando `npm ci` instala as versões registradas em `package-lock.json`. Com o servidor em execução, abra [http://localhost:3000](http://localhost:3000) ou a URL indicada no terminal.

## Testes automatizados

Os testes seguem o padrão **AAA (Arrange, Act, Assert)**. Por exemplo, no teste de envio de uma tarefa válida, as etapas são as seguintes.

1. **Arrange (preparar)** — Renderizar o formulário com uma nova função simulada por `jest.fn()` e localizar o campo e o botão.
2. **Act (agir)** — Simular a digitação e o clique em “Adicionar”.
3. **Assert (verificar)** — Confirmar que a função foi chamada exatamente uma vez com o texto esperado.

Os testes unitários exercitam componentes e o hook isoladamente. Os testes de integração renderizam a página real com os dados iniciais e verificam como as ações do usuário afetam a interface.

| Suíte | Tipo | Testes | Comportamentos verificados |
| --- | --- | ---: | --- |
| `NovaTarefa` | Unitário | 7 | Renderização, digitação, rejeição de entradas inválidas, envio, remoção de espaços e limpeza do campo |
| `ListaTarefas` | Unitário | 2 | Exibição dos itens e mensagem de lista vazia |
| `useContadorDeTarefas` | Unitário | 4 | Contagem de zero, uma e três tarefas e atualização para quatro após `rerender` |
| `page` | Integração | 5 | Título, tarefas e total iniciais, inclusão pelo formulário e atualização da lista e do contador |

Na raiz do projeto, execute `npm test` para rodar todas as suítes, `npm run test:watch` para acompanhar alterações ou `npm run test:coverage` para gerar o relatório de cobertura.

## Cobertura de testes

Na execução de referência, **4 suítes e 18 testes foram aprovados**, sem falhas. O Jest usa o provedor V8 e inclui na análise a página principal e os arquivos TypeScript de componentes e hooks, mesmo quando nenhum teste os importa. Arquivos de declaração de tipos ficam de fora.

| Métrica | Cobertura dos arquivos analisados |
| --- | ---: |
| Instruções | 100% |
| Ramificações | 93,33% |
| Funções | 100% |
| Linhas | 100% |

Os testes percorreram 14 das 15 ramificações. Em `GerenciadorTarefas`, a condição `if (!descricao) return;` protege a lista contra descrições vazias. Como `NovaTarefa` já bloqueia essas entradas antes de chamar `onAdicionar`, os testes da página executam a condição apenas com descrições válidas. O retorno antecipado permanece sem cobertura.

Após executar `npm run test:coverage`, abra `coverage/lcov-report/index.html` no navegador para consultar os resultados por arquivo.

## Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com Turbopack. |
| `npm run build` | Gera a compilação de produção com Turbopack. |
| `npm start` | Inicia o servidor de produção após o build. |
| `npm run lint` | Executa a análise estática com ESLint. |
| `npm test` | Executa as suítes do Jest. |
| `npm run test:watch` | Executa o Jest em modo interativo e acompanha alterações. |
| `npm run test:coverage` | Executa os testes e gera o relatório de cobertura. |

## Limitações

### Dados e persistência

Os dados iniciais são simulados. As tarefas adicionadas ficam apenas no estado do React, sem armazenamento local, banco de dados ou API externa. Ao recarregar a página, a lista volta às três tarefas iniciais.

### Vulnerabilidades conhecidas nas dependências

Na consulta realizada durante a revisão deste documento, `npm audit --include=dev` não reportou vulnerabilidades conhecidas na árvore de dependências analisada, incluindo as de desenvolvimento. O resultado depende das versões instaladas e dos avisos disponíveis no registro do npm no momento da consulta. Ele não garante a ausência de vulnerabilidades. Para verificar os avisos atuais, execute novamente `npm audit --include=dev`.
