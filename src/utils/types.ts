export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  runtime?: number;
  tagline?: string;
}
export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}
export interface Genre {
  id: number;
  name: string;
}
export interface MovieDetails extends Movie {
  genres: Genre[];
  credits: {
    cast: Cast[];
  };
}