# Frontend

Four frontends implement the same task list application (see [The Task project](../introduction)). React is the reference, the others look and behave identically. Each section has the same pages:

| Page                         | Concept                                                                  |
| ---------------------------- | ------------------------------------------------------------------------ |
| Overview                     | versions, project structure, build tooling, styling, how to run          |
| Entry point and routing      | mounting the app, route table, route parameters, redirects, lazy loading |
| Components                   | how the UI is split up, props, conditional rendering, lists              |
| State, reactivity and theme  | local state, derived values, the light/dark theme                        |
| Data fetching                | API client, loading, error and retry                                     |
| Forms and validation         | inputs, validation rules, errors from the API                            |

## Frameworks

| Framework                  | Port | State management                      | Router                   |
| -------------------------- | ---- | ------------------------------------- | ------------------------ |
| [React](./react/)          | 3001 | hooks (`useState`, `useMemo`, ...)    | React Router             |
| [Vue](./vue/)              | 3002 | Composition API (`ref`, `computed`)   | Vue Router               |
| [Angular](./angular/)      | 3003 | signals                               | Angular Router           |
| [Solid](./solid/)          | 3004 | signals, memos                        | Solid Router             |

All frontends are plain single page applications written in TypeScript with SCSS. They only use their framework's built-in state management and share the styles in `frontend/shared/styles`. The API base URL defaults to `http://localhost:8000/api`.
