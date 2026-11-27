import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiError, Task, TaskInput } from '../api/task';

// Dependency injection: HttpClient is injected, components get this service with inject().
// Every method returns an Observable, errors are converted to ApiError.
@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiBaseUrl}/tasks`;

  getAll() {
    return this.handle(this.http.get<Task[]>(this.url));
  }

  get(id: number | string) {
    return this.handle(this.http.get<Task>(`${this.url}/${id}`));
  }

  create(input: TaskInput) {
    return this.handle(this.http.post<Task>(this.url, input));
  }

  update(id: number | string, input: TaskInput) {
    return this.handle(this.http.put<Task>(`${this.url}/${id}`, input));
  }

  delete(id: number | string) {
    return this.handle(this.http.delete<void>(`${this.url}/${id}`));
  }

  private handle<T>(request: Observable<T>) {
    return request.pipe(
      catchError((response: HttpErrorResponse) => {
        if (response.status === 0) {
          return throwError(() => new ApiError('Cannot reach the server. Is the backend running?', 0));
        }
        // Every backend answers with { message, errors: [{ field, message }] }
        const body = response.error;
        return throwError(
          () => new ApiError(body?.message ?? `Request failed (${response.status})`, response.status, body?.errors ?? []),
        );
      }),
    );
  }
}
