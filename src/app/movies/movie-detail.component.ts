import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MovieApiService } from './movie-api.service';
import { MovieDetail } from './movie.model';

@Component({
  standalone: true,
  selector: 'app-movie-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-detail.component.html',
})
export class MovieDetailComponent implements OnInit {
  loading = false;
  error?: string;
  movie?: MovieDetail;

  constructor(private route: ActivatedRoute, private api: MovieApiService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) return;

    this.loading = true;
    this.api.detail(id).subscribe({
      next: (res) => {
        this.movie = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load movie details';
        this.loading = false;
      }
    });
  }
}
