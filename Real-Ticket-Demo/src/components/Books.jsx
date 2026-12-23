import { useRef, useState } from 'react'

const books = [
  {
    title: 'The Bible',
    image: 'https://um-insight.net/downloads/313/download/Holy-Bible.jpg?cb=d7c66cda21ffa0b59262145100eec59f&w=1050',
    description:
      "The Bible is the sacred collection of writings central to Christianity. It consists of the Old Testament and New Testament. The Old Testament contains accounts of creation, God's covenant with Israel, Jewish history, wisdom, and prophecy. The New Testament focuses on the life and teachings of Jesus Christ, His death and resurrection, the early Church, and Christian teachings. Christians regard the Bible as inspired by God and foundational to their faith.",
  },
  {
    title: 'The Apocrypha',
    image: 'https://m.media-amazon.com/images/I/81QbhTuFrXL._AC_UF1000,1000_QL80_.jpg',
    description:
      'The Apocrypha refers to a collection of ancient Jewish religious writings, many composed during the centuries before Jesus. These books include Tobit, Judith, Wisdom of Solomon, Sirach, Baruch, and 1 and 2 Maccabees. They contain teachings about wisdom, faith, history, prayer, and remaining faithful to God. These writings are included in Catholic and Eastern Orthodox biblical traditions, although their exact contents and classification vary. Most Protestant traditions place them outside the Old Testament canon.',
  },
  {
    title: 'The Talmud',
    image: 'https://images.booksense.com/images/447/323/9781396323447.jpg',
    description:
      'The Talmud is one of the most important collections of Jewish rabbinic teachings and discussions. It consists primarily of the Mishnah, which records Jewish oral law, and the Gemara, which contains rabbinic analysis and commentary on the Mishnah. There are two major versions: the Jerusalem Talmud and the Babylonian Talmud. It explores Jewish law, ethics, traditions, biblical interpretation, prayer, and everyday religious life. It remains foundational to Rabbinic Judaism.',
  },
  {
    title: 'The Ninety-Five Theses',
    image: 'https://ms.fortresspress.com/images/productsh/0800612655h.jpg',
    description:
      "Written by Martin Luther in 1517, the Ninety-Five Theses were a series of theological arguments criticizing the abuse of indulgences within the Catholic Church. Luther questioned the idea that financial contributions could reduce spiritual penalties and emphasized repentance and God's grace. Traditionally associated with the beginning of the Protestant Reformation, this document helped spark major religious debates that transformed Western Christianity.",
  },
  {
    title: 'Institutes of the Christian Religion',
    image: 'https://www.wtsbooks.com/cdn/shop/products/9780802881663_grande.jpg?v=1569286787',
    description:
      'Written by John Calvin and first published in 1536, this influential theological work systematically explains Protestant Christian beliefs. It discusses the knowledge of God, Scripture, creation, sin, salvation, Jesus Christ, the Holy Spirit, prayer, and the Church. Calvin emphasizes God\'s sovereignty, divine grace, faith, and predestination. The book became one of the most influential works in the development of Reformed and Presbyterian theology.',
  },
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
          <li key={book.title}>
            <button type="button" onClick={() => openBook(book)}>
              {book.title}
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
            <h2 id="book-dialog-title">{selectedBook.title}</h2>
            <div className="detail-template">
              <img
                className="detail-person-image"
                src={selectedBook.image}
                alt={`${selectedBook.title} cover`}
              />
              <div className="detail-text-placeholder">
                {selectedBook.description}
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default Books
