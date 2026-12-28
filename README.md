# "To Do List | Next.js e Testes Unitários

## Sobre o projeto

Projeto desenvolvido como atividade prática do curso de Desenvolvimento Front-end da EBAC, com o objetivo de aplicar os conceitos de testes unitários em uma aplicação Next.js 15.

A aplicação foi desenvolvida com base em uma lista de tarefas, explorando conceitos como Server Components, Client Components, componentes reutilizáveis, gerenciamento de estado e hooks personalizados.

## Funcionalidades

- Exibição de uma lista de tarefas com dados simulados.
- Adição de novas tarefas por meio de um formulário.
- Validação de campos vazios.
- Atualização automática da lista e do contador de tarefas.
- Layout responsivo com suporte aos temas claro e escuro.

## Tecnologias utilizadas

- Next.js 15 (App Router)
- React
- TypeScript
- CSS Modules
- Jest
- React Testing Library
- Git e GitHub

## Conceitos aplicados

- Server Components para carregamento dos dados iniciais.
- Client Components para gerenciamento das interações do usuário.
- Componentização e reutilização de código.
- Gerenciamento de estado com `useState`.
- Comunicação entre componentes por meio de props.
- Formulários controlados e validação de dados.
- Atualização imutável de arrays.
- Criação do hook personalizado `useContadorDeTarefas`.
- Testes unitários e de integração.

## Estrutura do projeto
```text
├── __tests__/
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   └── types/
├── jest.config.ts
├── jest.setup.ts
├── package.json
└── tsconfig.json
```

## Testes automatizados

Os testes foram desenvolvidos com Jest e React Testing Library, seguindo o padrão AAA (Arrange, Act, Assert).

Foram testados:

- A renderização e a validação do formulário.
- A submissão de novas tarefas.
- A exibição da lista de tarefas.
- O retorno e a atualização do contador.
- A integração entre os componentes da página.

### Resultados

| Resultado         | Quantidade |
| ----------------- | ---------: |
| Suítes aprovadas  |          4 |
| Testes aprovados  |         18 |
| Testes reprovados |          0 |

| Cobertura    | Resultado |
| ------------ | --------: |
| Linhas       |      100% |
| Funções      |      100% |
| Instruções   |      100% |
| Ramificações |    93,33% |

## Instalação e execução

É necessário ter o Node.js instalado.

Clone o repositório:
```bash
git clone https://github.com/marianalgarcialb-gif/todo-nextjs-testes.git
```

Acesse a pasta do projeto:
```bash
cd todo-nextjs-testes
```

Instale as dependências:
```bash
npm ci
```

Inicie a aplicação:
```bash
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## Executando os testes

Executar todos os testes:
```bash
npm test
```

Executar os testes em modo de observação:
```bash
npm run test:watch
```

Gerar o relatório de cobertura:
```bash
npm run test:coverage
```



##

Durante o desenvolvimento deste projeto, pude praticar a separação de responsabilidades entre componentes no Next.js e compreender como os testes automatizados podem ajudar a identificar erros e verificar o comportamento de uma aplicação React.

Como o objetivo principal da atividade é a prática de testes unitários, os dados são simulados e as tarefas adicionadas não são persistidas após o recarregamento da página."
