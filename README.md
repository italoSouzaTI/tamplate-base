# template-base (Expo + MVVM)

Template Expo (React Native + TypeScript) com **arquitetura MVVM por feature**, **React Navigation**, **React Query** (server-state) e **Axios** (HTTP) + critérios de qualidade (lint/format, commits, testes, API, DI, env).

## Rodando o projeto

- **Instalar deps**: `npm i`
- **Iniciar**: `npm start`
- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **Web**: `npm run web`

## Scripts de qualidade

- **Lint**: `npm run lint`
- **Format**: `npm run format`
- **Testes**: `npm test`

## Estrutura (MVVM por feature)

```
src/
  app/
    App.tsx
    navigation/
      RootNavigator.tsx
      types.ts
    providers/
      AppContainerProvider.tsx
      ReactQueryProvider.tsx
  features/
    home/
      ui/
        HomeScreen.tsx
        HomeScreen.test.tsx
      view-model/
        useHomeViewModel.ts
      domain/
        greeting.ts
        greetingRepository.ts
      data/
        greetingRepositoryImpl.ts
  infra/
    config/
      env.ts
    di/
      container.ts
      createContainer.ts
    http/
      apiError.ts
      axiosClient.ts
  shared/
    ui/
      atoms/
        Spacer.tsx
    types/
      brand.ts
    utils/
      assertNever.ts
```

## Contratos MVVM (regras)

- **View (`ui/`)**
  - Não chama `fetch`/HTTP diretamente.
  - Não depende de `infra/` nem de implementações.
  - Só renderiza e dispara ações do ViewModel.

## UI (Atomic Design)

- **Shared UI** em `src/shared/ui/` seguindo Atomic Design:
  - `atoms/`, `molecules/`, `organisms/`, `templates/`
- Regras:
  - `shared/ui/**` e `features/**/ui/**` **não** importam `src/infra/**`
  - componentes atômicos devem ser “burros” (controlados por props)

- **ViewModel (`view-model/`)**
  - Expõe `state` + `actions` (idealmente via hook `use<Screen>ViewModel()`).
  - Orquestra chamadas ao domínio/repositórios e mapeia erros para estado de UI.
  - Pode depender de `infra/di` (via `useAppContainer`) para obter dependências.

- **Model**
  - **Domain (`domain/`)**: tipos/regras puras e interfaces (ex.: `GreetingRepository`).
  - **Data (`data/`)**: implementação (DTO/mappers/repos) e integração (HTTP) via `infra/http`.

## Navegação (React Navigation)

O `RootNavigator` fica em `src/app/navigation/RootNavigator.tsx` e as rotas são tipadas em `src/app/navigation/types.ts`.

## API (Axios) + React Query (server-state)

- HTTP padrão: `src/infra/http/axiosClient.ts` com:
  - **timeout** via Axios
  - **interceptors** (ponto central para auth/log/refresh)
  - **mapeamento de erro** em `ApiError`

- Server-state: `@tanstack/react-query`
  - ViewModel usa `useQuery`/`useMutation`
  - UI consome `state` + `actions` do ViewModel

Regras:

- **DTOs** vivem em `data/` (ex.: `GreetingDto`) e são mapeados para `domain/` antes de chegar na UI.
- **ViewModel** não chama Axios diretamente; ele chama repositório e usa React Query para ciclo de vida/cache.

## DI (injeção de dependências)

DI é feita por um container simples:

- `src/infra/di/createContainer.ts` monta dependências (env + axios + repositories).
- `src/app/providers/AppContainerProvider.tsx` fornece o container via Context.
  - Em app real, o provider fica “por fora” do navigator (ver `src/app/App.tsx`).

Uso:

- ViewModel acessa dependências via `useAppContainer()`.

## Env (config/segredos)

Padrão:

- `.env` **não é commitado** (veja `.gitignore`)
- `.env.example` é a referência pública.

Fontes de env:

- `app.config.ts` carrega `.env` e expõe em `extra`.
- `src/infra/config/env.ts` valida em runtime com `zod`.

### Como configurar

1. Crie `.env` na raiz:

```bash
cp .env.example .env
```

2. Ajuste `API_BASE_URL` (exemplo):

```bash
API_BASE_URL=https://minha-api.com/api
```

## Critérios (enforcement)

### ESLint + Prettier

- ESLint: `eslint.config.cjs`
- Prettier: `.prettierrc.json`
- Hooks de commit rodam `prettier` e `eslint --fix` via `lint-staged`.

### Commits (Conventional Commits)

Regras:

- `feat: ...` nova feature
- `fix: ...` correção
- `chore: ...` manutenção
- `test: ...` testes
- `docs: ...` documentação

Exemplos:

- `feat(home): criar HomeScreen com MVVM`
- `fix(http): tratar timeout corretamente`

Enforcement:

- `commitlint.config.cjs` + hook `commit-msg` (husky).

### Testes

- Jest + RTL (`jest-expo`)
- Exemplo: `src/features/home/ui/HomeScreen.test.tsx`
