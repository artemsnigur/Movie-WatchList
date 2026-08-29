import type { Movie } from './types'

type MovieListProps = {
  movies: Movie[]
}

function MovieList({ movies }: MovieListProps) {
  return (
    <ul>
      {movies.map((movie) => (
        <li key={movie.id}>
          {movie.title} ({movie.year}) {movie.watched ? '— watched' : ''}
        </li>
      ))}
    </ul>
  )
}

export default MovieList
