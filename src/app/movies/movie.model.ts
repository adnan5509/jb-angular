export interface MovieListItem {
  id: number;
  title: string;
  year: number;
  posterUrl: string;
}

export interface Rating {
  source: string;
  value: string;
}

export interface MovieDetail {
  id: number;
  title: string;
  year: number;
  genres: string[];
  director: string;
  actors: string[];
  plot: string;
  posterUrl: string;
  ratings: Rating[];
}

export interface PagedResponse<T> {
  items: T[];
  total: number;
  page: number; // 1-based
  size: number;
}
