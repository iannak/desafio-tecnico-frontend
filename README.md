# Desafio Técnico Frontend - Criador de Formulários Dinâmicos
Implementei uma aplicação web completa para criação de formulários dinâmicos utilizando Next.js, TypeScript, TailwindCSS e Shadcn/UI, conforme solicitado no desafio técnico.

### 1. Estrutura do Projeto
- Configuração completa do Next.js com TypeScript
- Integração do TailwindCSS e Shadcn/UI
- Organização de pastas seguindo boas práticas
### 2. Criação de Formulários
- Interface para criar formulários com título e descrição
- Adição de perguntas de diferentes tipos:
  - Texto
  - Número
  - Seleção (dropdown)
  - Múltipla escolha (radio)
  - Caixas de seleção (checkbox)
- Configuração de opções para perguntas de múltipla escolha
### 3. Condicionalidades
- Sistema de condições para exibir perguntas com base em respostas anteriores
- Suporte a diferentes operadores de condição (igual, diferente, contém, etc.)
### 4. Gerenciamento de Formulários
- Listagem de formulários criados
- Edição de formulários existentes
- Exclusão de formulários
### 5. Preenchimento de Formulários
- Interface para visualizar e preencher formulários
- Exibição dinâmica de perguntas condicionais
- Validação de campos obrigatórios
- Armazenamento de respostas
### 6. Persistência de Dados
- Implementação de serviço para armazenamento local (localStorage)
- Estrutura de dados bem definida com TypeScript
## Arquivos Principais
- Páginas :
  
  - /src/app/page.tsx : Página inicial
  - /src/app/formularios/page.tsx : Listagem de formulários
  - /src/app/formularios/criar/page.tsx : Criação de formulários
  - /src/app/formularios/editar/[id]/page.tsx : Edição de formulários
  - /src/app/formularios/[id]/page.tsx : Visualização e preenchimento de formulários
- Componentes :
  
  - /src/components/form/QuestionEditor.tsx : Editor de perguntas
  - /src/components/form/FormRenderer.tsx : Renderizador de formulários para preenchimento
- Serviços e Tipos :
  
  - /src/services/formService.ts : Serviço para gerenciamento de formulários
  - /src/types/form.ts : Definições de tipos e esquemas de validação

## Instalação e Execução

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

### Passos para Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/desafio-tecnico-frontend.git
   cd desafio-tecnico-frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   # ou
   yarn install
   ```

3. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

4. Acesse a aplicação em seu navegador:
   ```
   http://localhost:3000
   ```

## Licença

Este projeto está sob a licença MIT.