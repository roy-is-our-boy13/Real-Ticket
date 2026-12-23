import { useRef, useState } from 'react'

const movies = [
  {
    title: 'The Passion Of Christ',
    image:
      'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRmde7KU6tYdKbwKNfG9O6on7q5N0ankuiKlRXJ71rL1hGXvlFB',
    description:
      "Directed by Mel Gibson, this biblical drama portrays the final hours of Jesus Christ's life, focusing on His suffering, crucifixion, and death. The film depicts events surrounding His arrest, trial, scourging, and journey to Calvary. It emphasizes Jesus' sacrifice, love, forgiveness, and willingness to suffer for humanity's salvation. It is known for its intense portrayal of the Passion narrative.",
  },
  {
    title: 'The Nativity',
    image:
      'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRAH5KCmyxa20i4YXbxZwASl-ax5Aug6az_MLu3tNoqYM53QV3x',
    description:
      "Directed by Catherine Hardwicke, this biblical film tells the story of the birth of Jesus Christ. It follows Mary and Joseph as they navigate Mary's miraculous pregnancy, their journey to Bethlehem, and the challenges surrounding Jesus' birth. The film explores faith, obedience, humility, prophecy, and God's promise of a Messiah. It brings the Nativity accounts from the Gospels of Matthew and Luke to the screen.",
  },
  {
    title: 'Ben-Hur',
    image: 'https://i.ebayimg.com/images/g/io0AAOSwU-pXt8vO/s-l400.jpg',
    description:
      'Directed by William Wyler and starring Charlton Heston, Ben-Hur is a historical epic set during the time of Jesus Christ. It follows Judah Ben-Hur, a Jewish prince who is betrayed by his childhood friend and sentenced to slavery. His journey becomes one of revenge, suffering, forgiveness, and redemption. Although Jesus is not the central character, His presence and teachings profoundly influence the story. The film explores the power of forgiveness and the transformation of the human heart.',
  },
  {
    title: 'Indianan Jones: Raiders of the Lost Ark',
    image:
      'https://m.media-amazon.com/images/M/MV5BOGNhMjg2ZjgtYzk4Ni00MTViLTg1MmUtYzM2MDZiYjZlMmU3XkEyXkFqcGc@._V1_.jpg',
    description:
      'Directed by Steven Spielberg, this adventure film follows archaeologist Indiana Jones as he searches for the biblical Ark of the Covenant. Set in 1936, Indiana races against Nazi forces who want to obtain the Ark for their own purposes. The film draws inspiration from biblical history, ancient archaeology, and the religious significance of the Ark, which is described in the Old Testament as a sacred container associated with God\'s covenant with Israel. It combines historical adventure, mythology, and supernatural elements.',
  },
  {
    title: 'The Ten Commandments',
    image:
      'https://cdn.shopify.com/s/files/1/0674/5433/7265/files/0032429258328_p0.jpg?v=1765412315',
    description:
      "Directed by Cecil B. DeMille and starring Charlton Heston as Moses, this biblical epic portrays the story of Moses and the Israelites' liberation from slavery in Egypt. It follows Moses' journey from his upbringing in Pharaoh's household to his calling by God, confrontation with Pharaoh, and leadership of the Israelites through the Exodus. The film highlights God's deliverance, faith, obedience, freedom, and the giving of the Ten Commandments at Mount Sinai. It is based primarily on the biblical Book of Exodus.",
  },
]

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
          <li key={movie.title}>
            <button type="button" onClick={() => openMovie(movie)}>
              {movie.title}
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
            <h2 id="movie-dialog-title">{selectedMovie.title}</h2>
            <div className="detail-template">
              <img
                className="detail-person-image"
                src={selectedMovie.image}
                alt={`${selectedMovie.title} poster`}
              />
              <div className="detail-text-placeholder">
                {selectedMovie.description}
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default Movies


