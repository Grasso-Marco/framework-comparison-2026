import { Routes } from '@angular/router';
import { EditTaskPage } from './pages/edit-task-page';
import { NewTaskPage } from './pages/new-task-page';
import { TaskDetailPage } from './pages/task-detail-page';
import { TaskPage } from './pages/task-page';

// Routing: a route table. App renders the navbar and a <router-outlet> for the matched page.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'tasks', component: TaskPage },
  { path: 'tasks/new', component: NewTaskPage },
  { path: 'tasks/:id', component: TaskDetailPage },
  { path: 'tasks/:id/edit', component: EditTaskPage },
  {
    // Route-level code splitting: the Stats chunk is only downloaded on first visit
    path: 'stats',
    loadComponent: () => import('./pages/stats-page').then((m) => m.StatsPage),
  },
  { path: '**', redirectTo: 'tasks' },
];
