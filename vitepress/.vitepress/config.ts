import { defineConfig, type DefaultTheme } from 'vitepress'

// Every framework has the same set of pages, so the sidebars are generated from two lists
const backends = [
  { id: 'fastify', name: 'Fastify' },
  { id: 'fastapi', name: 'FastAPI' },
  { id: 'nestjs', name: 'NestJS' },
  { id: 'aspnet', name: 'ASP.NET' },
  { id: 'symfony', name: 'Symfony' },
  { id: 'django', name: 'Django' },
  { id: 'laravel', name: 'Laravel' },
]

const frontends = [
  { id: 'react', name: 'React' },
  { id: 'vue', name: 'Vue' },
  { id: 'angular', name: 'Angular' },
  { id: 'solid', name: 'Solid' },
]

const backendPages = [
  { page: '', text: 'Overview' },
  { page: 'bootstrap', text: 'Bootstrap and dependency injection' },
  { page: 'routing', text: 'Routing and handlers' },
  { page: 'validation', text: 'Request validation' },
  { page: 'database', text: 'Database access (ORM)' },
  { page: 'errors', text: 'Error handling' },
  { page: 'cors-and-docs', text: 'CORS and API docs' },
]

const frontendPages = [
  { page: '', text: 'Overview' },
  { page: 'routing', text: 'Entry point and routing' },
  { page: 'components', text: 'Components' },
  { page: 'state', text: 'State, reactivity and theme' },
  { page: 'data-fetching', text: 'Data fetching' },
  { page: 'forms', text: 'Forms and validation' },
]

function frameworkSidebar(
  section: 'backend' | 'frontend',
  frameworks: { id: string; name: string }[],
  pages: { page: string; text: string }[],
): DefaultTheme.SidebarMulti {
  const sidebar: DefaultTheme.SidebarMulti = {}
  for (const { id, name } of frameworks) {
    sidebar[`/${section}/${id}/`] = [
      {
        text: `${section === 'backend' ? 'Backend' : 'Frontend'}: ${name}`,
        items: pages.map(({ page, text }) => ({ text, link: `/${section}/${id}/${page}` })),
      },
      {
        text: 'Other frameworks',
        collapsed: true,
        items: [
          { text: `All ${section} frameworks`, link: `/${section}/` },
          ...frameworks.filter((f) => f.id !== id).map((f) => ({ text: f.name, link: `/${section}/${f.id}/` })),
        ],
      },
    ]
  }
  return sidebar
}

export default defineConfig({
  title: 'Framework Comparison',
  description: 'The same ToDo task list application built with seven backend and four frontend frameworks.',
  cleanUrls: true,
  markdown: {
    lineNumbers: true,
  },
  themeConfig: {
    nav: [
      { text: 'Introduction', link: '/introduction' },
      { text: 'Frontend', link: '/frontend/', activeMatch: '/frontend/' },
      { text: 'Backend', link: '/backend/', activeMatch: '/backend/' },
    ],
    sidebar: {
      ...frameworkSidebar('backend', backends, backendPages),
      ...frameworkSidebar('frontend', frontends, frontendPages),
      '/backend/': [
        {
          text: 'Backend',
          items: [
            { text: 'Overview', link: '/backend/' },
            ...backends.map((b) => ({ text: b.name, link: `/backend/${b.id}/` })),
          ],
        },
      ],
      '/frontend/': [
        {
          text: 'Frontend',
          items: [
            { text: 'Overview', link: '/frontend/' },
            ...frontends.map((f) => ({ text: f.name, link: `/frontend/${f.id}/` })),
          ],
        },
      ],
      '/': [{ text: 'Introduction', items: [{ text: 'The Task project', link: '/introduction' }] }],
    },
    outline: { level: [2, 3], label: 'On this page' },
    search: { provider: 'local' },
  },
})
