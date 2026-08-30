import { useState } from 'react'
import type { Movie } from './types'
import MovieList from './MovieList'
import './App.css'

const initialMovies: Movie[] = [
  { id: '1', title: 'Arrival', year: 2016, watched: true },
  { id: '2', title: 'Parasite', year: 2019, watched: false },
  { id: '3', title: 'Dune', year: 2021, watched: false },
]

function App() {
  const [movies, setMovies] = useState<Movie[]>(initialMovies)

  function toggleWatched(id: string) {
    setMovies((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    )
  }

  return (
    <main>
      <h1>My Watchlist</h1>
      <MovieList movies={movies} onToggleWatched={toggleWatched} />
    </main>
  )
}

export default App
