import { useRef, useState } from 'react'

const books = [
  {
    title: 'The Bible',
    image: 'https://chatgpt.com/s/i_6b2c1b5fc9e08191924e96968fd6308d',
    description:
      "The Bible is the sacred collection of writings central to Christianity. It consists of the Old Testament and New Testament. The Old Testament contains accounts of creation, God's covenant with Israel, Jewish history, wisdom, and prophecy. The New Testament focuses on the life and teachings of Jesus Christ, His death and resurrection, the early Church, and Christian teachings. Christians regard the Bible as inspired by God and foundational to their faith.",
  },
  {
    title: 'The Apocrypha',
    image: 'https://chatgpt.com/s/i_6b2c1b684b1881919f1891d7a2cb5561',
    description:
      'The Apocrypha refers to a collection of ancient Jewish religious writings, many composed during the centuries before Jesus. These books include Tobit, Judith, Wisdom of Solomon, Sirach, Baruch, and 1 and 2 Maccabees. They contain teachings about wisdom, faith, history, prayer, and remaining faithful to God. These writings are included in Catholic and Eastern Orthodox biblical traditions, although their exact contents and classification vary. Most Protestant traditions place them outside the Old Testament canon.',
  },
  {
    title: 'The Talmud',
    image: 'https://chatgpt.com/s/i_6b2c1b6f4510819196e645ff4b9a1c4a',
    description:
      'The Talmud is one of the most important collections of Jewish rabbinic teachings and discussions. It consists primarily of the Mishnah, which records Jewish oral law, and the Gemara, which contains rabbinic analysis and commentary on the Mishnah. There are two major versions: the Jerusalem Talmud and the Babylonian Talmud. It explores Jewish law, ethics, traditions, biblical interpretation, prayer, and everyday religious life. It remains foundational to Rabbinic Judaism.',
  },
  {
    title: 'The Ninety-Five Theses',
    image: 'https://chatgpt.com/s/i_6b2c1b74660c81919e498c5e41a69e5f',
    description:
      "Written by Martin Luther in 1517, the Ninety-Five Theses were a series of theological arguments criticizing the abuse of indulgences within the Catholic Church. Luther questioned the idea that financial contributions could reduce spiritual penalties and emphasized repentance and God's grace. Traditionally associated with the beginning of the Protestant Reformation, this document helped spark major religious debates that transformed Western Christianity.",
  },
  {
    title: 'Institutes of the Christian Religion',
    image: 'https://chatgpt.com/s/i_6b2c1b7c0d188191be70fc5999d0642a',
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
