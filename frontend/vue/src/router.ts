import { createRouter, createWebHistory } from 'vue-router'
import NewTaskPage from './pages/NewTaskPage.vue'
import EditTaskPage from './pages/EditTaskPage.vue'
import TaskDetailPage from './pages/TaskDetailPage.vue'
import TaskPage from './pages/TaskPage.vue'

// Routing: a route table. App.vue renders the navbar and a <RouterView> for the matched page.
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/tasks' },
    { path: '/tasks', component: TaskPage },
    { path: '/tasks/new', component: NewTaskPage },
    { path: '/tasks/:id', component: TaskDetailPage },
    { path: '/tasks/:id/edit', component: EditTaskPage },
    // Route-level code splitting: the Stats chunk is only downloaded on first visit
    { path: '/stats', component: () => import('./pages/StatsPage.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/tasks' },
  ],
})
