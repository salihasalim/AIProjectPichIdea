import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Idea, CreateIdeaDto, UpdateIdeaDto } from '../models/idea.model';

@Injectable({
  providedIn: 'root'
})
export class IdeaService {
  // Use relative path; proxy.conf.json will forward /api to backend
  private readonly apiUrl = '/api/ideas';

  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse) {
    console.error('API Error:', error);
    return throwError(() => error);
  }

  getIdeas(): Observable<Idea[]> {
    return this.http.get<Idea[]>(this.apiUrl).pipe(catchError(this.handleError));
  }

  getIdea(id: number): Observable<Idea> {
    return this.http.get<Idea>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  createIdea(idea: CreateIdeaDto): Observable<Idea> {
    return this.http.post<Idea>(this.apiUrl, idea).pipe(catchError(this.handleError));
  }

  updateIdea(id: number, idea: UpdateIdeaDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, idea).pipe(catchError(this.handleError));
  }

  deleteIdea(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  voteForIdea(id: number): Observable<Idea> {
    return this.http.post<Idea>(`${this.apiUrl}/${id}/vote`, {}).pipe(catchError(this.handleError));
  }
}