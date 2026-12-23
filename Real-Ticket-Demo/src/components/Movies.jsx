import { useRef, useState } from 'react'

const movies = ['Movie title']

function Movies() {
  const [selectedMovie, setSelectedMovie] = useState(null)
  const dialogRef = useRef(null)

  function openMovie(movie) {
    setSelectedMovie(movie)
    dialogRef.current?.showModal()
  }

  return (
    <section className="page-section" id="movies">
      <h1>Movies</h1>
      <ul className="detail-list">
        {movies.map((movie) => (
          <li key={movie}>
            <button type="button" onClick={() => openMovie(movie)}>
              {movie}
            </button>
          </li>
        ))}
      </ul>
      <dialog
        className="detail-dialog"
        ref={dialogRef}
        aria-labelledby="movie-dialog-title"
        onClose={() => setSelectedMovie(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current.close()
          }
        }}
      >
        {selectedMovie && (
          <>
            <button
              className="detail-dialog-close"
              type="button"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
            <h2 id="movie-dialog-title">{selectedMovie}</h2>
            <div className="detail-template">
              <div className="detail-image-placeholder">Poster goes here</div>
              <div className="detail-text-placeholder">
                Movie details go here
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default Movies
