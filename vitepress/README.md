# Documentation (VitePress)

A [VitePress](https://vitepress.dev) site that explains the core concepts of every framework used in the Task project: seven backends and four frontends.

| Package   | Version |
| --------- | ------- |
| VitePress | 1.6     |

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in .vitepress/dist
```

## Structure

```
vitepress/
  index.md, introduction.md      home page and the Task project (database, API, frontend features)
  backend/
    index.md                     overview of the backends
    <framework>/                 fastify, fastapi, nestjs, aspnet, symfony, django, laravel
  frontend/
    index.md                     overview of the frontends
    <framework>/                 react, vue, angular, solid
  .vitepress/config.ts           navigation, sidebars (generated from the lists of frameworks and pages)
```

Every framework has the same pages, so a concept can be compared across frameworks. The `index.md` of a framework is its table of contents.

| Backend page          | Frontend page          |
| --------------------- | ---------------------- |
| `index`               | `index`                |
| `bootstrap`           | `routing`              |
| `routing`             | `components`           |
| `validation`          | `state`                |
| `database`            | `data-fetching`        |
| `errors`              | `forms`                |
| `cors-and-docs`       |                        |

## Code on the pages

No code is copied or written for the documentation. Every snippet includes real lines of a project file, with the file path as the title of the block:

````md
```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{18,28}-->
```
````

`@` is the VitePress root, so `@/../` reaches the project root, and `{18,28}` selects the lines. When a source file changes, the line ranges of the pages that include it must be checked (the build fails if a range runs past the end of a file, but not if it only selects the wrong lines).
