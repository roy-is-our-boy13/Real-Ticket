import { useRef, useState } from 'react'

const books = [
  'The Bible',
  'The Apocrypha',
  'The Talmud',
  'The Ninety-Five Theses',
  'Institutes of the Christian Religion',
]

function Books() {
  const [selectedBook, setSelectedBook] = useState(null)
  const dialogRef = useRef(null)

  function openBook(book) {
    setSelectedBook(book)
    dialogRef.current?.showModal()
  }

  return (
    <section className="page-section" id="books">
      <h1>Books</h1>
      <ul className="detail-list">
        {books.map((book) => (
          <li key={book}>
            <button type="button" onClick={() => openBook(book)}>
              {book}
            </button>
          </li>
        ))}
      </ul>
      <dialog
        className="detail-dialog"
        ref={dialogRef}
        aria-labelledby="book-dialog-title"
        onClose={() => setSelectedBook(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current.close()
          }
        }}
      >
        {selectedBook && (
          <>
            <button
              className="detail-dialog-close"
              type="button"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
            <h2 id="book-dialog-title">{selectedBook}</h2>
            <div className="detail-template">
              <div className="detail-image-placeholder">Cover goes here</div>
              <div className="detail-text-placeholder">
                Book details go here
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default Books
