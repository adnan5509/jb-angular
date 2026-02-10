import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovieDetail, MovieListItem, PagedResponse } from './movie.model';

@Injectable({ providedIn: 'root' })
export class MovieApiService {
  private readonly baseUrl = '/api/movies';

  constructor(private http: HttpClient) {}

  search(q: string, page: number, size = 10): Observable<PagedResponse<MovieListItem>> {
    const params = new HttpParams()
      .set('q', q)
      .set('page', String(page))
      .set('size', String(size));

    return this.http.get<PagedResponse<MovieListItem>>(`${this.baseUrl}/search`, { params });
  }

  detail(id: number): Observable<MovieDetail> {
    return this.http.get<MovieDetail>(`${this.baseUrl}/${id}`);
  }
}
