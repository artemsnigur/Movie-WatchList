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
  const [movies] = useState<Movie[]>(initialMovies)

  return (
    <main>
      <h1>My Watchlist</h1>
      <MovieList movies={movies} />
    </main>
  )
}

export default App
