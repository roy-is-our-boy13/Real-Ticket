import { useRef, useState } from 'react'

const people = [
  'Jesus of Nazareth',
  'St Michael Archangel',
  'Martin Luther',
  'John Calvin',
  'John Wesley',
]
/** Testing the Bio component */
function Bio() {
  const [selectedPerson, setSelectedPerson] = useState(null)
  const dialogRef = useRef(null)

  function openBio(person) {
    setSelectedPerson(person)
    dialogRef.current?.showModal()
  }

  return (
    <section className="page-section" id="bio">
      <h1>Bio</h1>
      <ul className="detail-list">
        {people.map((person) => (
          <li key={person}>
            <button type="button" onClick={() => openBio(person)}>
              {person}
            </button>
          </li>
        ))}
      </ul>
      <dialog
        className="detail-dialog"
        ref={dialogRef}
        aria-labelledby="bio-dialog-title"
        onClose={() => setSelectedPerson(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current.close()
          }
        }}
      >
        {selectedPerson && (
          <>
            <button
              className="detail-dialog-close"
              type="button"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
            <h2 id="bio-dialog-title">{selectedPerson}</h2>
            <div className="detail-template">
              <div className="detail-image-placeholder">Picture goes here</div>
              <div className="detail-text-placeholder">Bio goes here</div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default Bio
