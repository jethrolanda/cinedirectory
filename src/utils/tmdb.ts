import { Movie, MovieDetails, Genre } from './types';

// Mock Data for initial render
const MOCK_MOVIES: Movie[] = [{
  id: 1,
  title: 'Dune: Part Two',
  overview: 'Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
  poster_path: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  backdrop_path: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
  release_date: '2024-02-27',
  vote_average: 8.3,
  genre_ids: [28, 878, 12],
  tagline: 'Long live the fighters.'
}, {
  id: 2,
  title: 'Oppenheimer',
  overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
  poster_path: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  backdrop_path: 'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
  release_date: '2023-07-19',
  vote_average: 8.1,
  genre_ids: [18, 36],
  tagline: 'The world forever changes.'
}, {
  id: 3,
  title: 'Poor Things',
  overview: 'Brought back to life by an unorthodox scientist, a young woman runs off with a debauched lawyer on a whirlwind adventure across the continents.',
  poster_path: 'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg',
  backdrop_path: 'https://image.tmdb.org/t/p/original/bQS43HSLZzMjZkcHJz4fGc7fNdz.jpg',
  release_date: '2023-12-07',
  vote_average: 7.8,
  genre_ids: [878, 10749, 35],
  tagline: "She's like nothing you've ever seen."
}, {
  id: 4,
  title: 'The Zone of Interest',
  overview: 'The commandant of Auschwitz, Rudolf Höss, and his wife Hedwig, strive to build a dream life for their family in a house and garden next to the camp.',
  poster_path: 'https://image.tmdb.org/t/p/w500/hUu9zyZmDD8VZegKi1iK1CO0Jau.jpg',
  backdrop_path: 'https://image.tmdb.org/t/p/original/pWsD91G2R1Da3AKM3mxr3UGTghc.jpg',
  release_date: '2023-12-15',
  vote_average: 7.2,
  genre_ids: [18, 36, 10752],
  tagline: 'Dissociation from the horror.'
}, {
  id: 5,
  title: 'Past Lives',
  overview: "Nora and Hae Sung, two deeply connected childhood friends, are wrest apart after Nora's family emigrates from South Korea. Two decades later, they are reunited in New York for one fateful week as they confront notions of destiny, love, and the choices that make a life.",
  poster_path: 'https://image.tmdb.org/t/p/w500/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg',
  backdrop_path: 'https://image.tmdb.org/t/p/original/x2IqsMlpbOhS8zNC8JXgUvj8eR0.jpg',
  release_date: '2023-06-02',
  vote_average: 7.8,
  genre_ids: [18, 10749],
  tagline: 'Destiny is a choice.'
}, {
  id: 6,
  title: 'Anatomy of a Fall',
  overview: "A woman is suspected of her husband's murder, and their blind son faces a moral dilemma as the sole witness.",
  poster_path: 'https://image.tmdb.org/t/p/w500/kGs5esnmZ2ALL9C02Zf178F596K.jpg',
  backdrop_path: 'https://image.tmdb.org/t/p/original/azD31DjpV3PJfjF3h72LVw2WCSD.jpg',
  release_date: '2023-08-23',
  vote_average: 7.6,
  genre_ids: [53, 9648, 80],
  tagline: 'Did she do it?'
}];
const MOCK_GENRES: Genre[] = [{
  id: 28,
  name: 'Action'
}, {
  id: 12,
  name: 'Adventure'
}, {
  id: 16,
  name: 'Animation'
}, {
  id: 35,
  name: 'Comedy'
}, {
  id: 80,
  name: 'Crime'
}, {
  id: 99,
  name: 'Documentary'
}, {
  id: 18,
  name: 'Drama'
}, {
  id: 10751,
  name: 'Family'
}, {
  id: 14,
  name: 'Fantasy'
}, {
  id: 36,
  name: 'History'
}, {
  id: 27,
  name: 'Horror'
}, {
  id: 10402,
  name: 'Music'
}, {
  id: 9648,
  name: 'Mystery'
}, {
  id: 10749,
  name: 'Romance'
}, {
  id: 878,
  name: 'Science Fiction'
}, {
  id: 10770,
  name: 'TV Movie'
}, {
  id: 53,
  name: 'Thriller'
}, {
  id: 10752,
  name: 'War'
}, {
  id: 37,
  name: 'Western'
}];
export const tmdb = {
  getTrending: async (): Promise<Movie[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_MOVIES;
  },
  getMovieDetails: async (id: number): Promise<MovieDetails> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const movie = MOCK_MOVIES.find(m => m.id === id) || MOCK_MOVIES[0];
    return {
      ...movie,
      genres: MOCK_GENRES.filter(g => movie.genre_ids.includes(g.id)),
      runtime: 166,
      credits: {
        cast: [{
          id: 1,
          name: 'Timothée Chalamet',
          character: 'Paul Atreides',
          profile_path: null
        }, {
          id: 2,
          name: 'Zendaya',
          character: 'Chani',
          profile_path: null
        }, {
          id: 3,
          name: 'Rebecca Ferguson',
          character: 'Lady Jessica',
          profile_path: null
        }, {
          id: 4,
          name: 'Javier Bardem',
          character: 'Stilgar',
          profile_path: null
        }, {
          id: 5,
          name: 'Josh Brolin',
          character: 'Gurney Halleck',
          profile_path: null
        }]
      }
    };
  },
  searchMovies: async (query: string): Promise<Movie[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
  },
  getGenres: async (): Promise<Genre[]> => {
    return MOCK_GENRES;
  },
  discoverMovies: async (genreId?: number): Promise<Movie[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    if (!genreId) return MOCK_MOVIES;
    return MOCK_MOVIES.filter(m => m.genre_ids.includes(genreId));
  }
};