import { Routes } from '@angular/router';
import { MovieSearchComponent } from './movies/movie-search.component';
import { MovieDetailComponent } from './movies/movie-detail.component';

export const routes: Routes = [
  { path: '', component: MovieSearchComponent },
  { path: 'movies/:id', component: MovieDetailComponent },
];
