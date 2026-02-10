import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MovieApiService } from './movie-api.service';
import { MovieListItem } from './movie.model';

@Component({
  standalone: true,
  selector: 'app-movie-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-search.component.html',
})
export class MovieSearchComponent {
  q = '';
  page = 1;
  size = 10;
  total = 0;

  loading = false;
  error?: string;
  items: MovieListItem[] = [];

  constructor(private api: MovieApiService, private router: Router) {}

  onSearch(): void {
    const query = this.q.trim();
    if (!query) return;

    this.page = 1;
    this.fetch();
  }

  fetch(): void {
    const query = this.q.trim();
    if (!query) return;

    this.loading = true;
    this.error = undefined;

    this.api.search(query, this.page, this.size).subscribe({
      next: (res) => {
        this.items = res.items;
        this.total = res.total;
        this.page = res.page;
        this.size = res.size;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load movies';
        this.loading = false;
      }
    });
  }

  open(movie: MovieListItem): void {
    this.router.navigate(['/movies', movie.id]);
  }

  totalPages(): number {
    return Math.max(1, Math.ceil(this.total / this.size));
  }

  prev(): void {
    if (this.page <= 1) return;
    this.page--;
    this.fetch();
  }

  next(): void {
    if (this.page >= this.totalPages()) return;
    this.page++;
    this.fetch();
  }
}
