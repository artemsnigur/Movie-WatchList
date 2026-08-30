import type { Movie } from './types'

type MovieListProps = {
  movies: Movie[]
  onToggleWatched: (id: string) => void
}

function MovieList({ movies, onToggleWatched }: MovieListProps) {
  return (
    <ul>
      {movies.map((movie) => (
        <li key={movie.id}>
          <label>
            <input
              type="checkbox"
              checked={movie.watched}
              onChange={() => onToggleWatched(movie.id)}
            />
            {movie.title} ({movie.year})
          </label>
        </li>
      ))}
    </ul>
  )
}

export default MovieList
