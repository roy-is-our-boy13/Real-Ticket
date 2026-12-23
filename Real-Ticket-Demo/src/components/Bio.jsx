import { useRef, useState } from 'react'

/** Bio component */
const people = [
  {
    name: 'Jesus of Nazareth',
    image:
      'https://chatgpt.com/backend-api/share/post/i_6b2c16218d5481918434e23524d4651e/web-image/i_6b2c16218d5481918434e23524d4651e-attachment-0',
    bio: [
      'Central figure of Christianity.',
      "Jewish teacher and preacher who proclaimed the Kingdom of God.",
      'Christians believe He is the Son of God, the Messiah, and Savior of humanity.',
      "His teachings emphasized love, forgiveness, repentance, faith, and loving God and one's neighbor.",
      'Christians believe He was crucified, resurrected, and offers salvation and eternal life.',
    ],
  },
  {
    name: 'St Michael Archangel',
    image:
      'https://chatgpt.com/backend-api/share/post/i_6b2c16236a28819198efc16ba19281aa/web-image/i_6b2c16236a28819198efc16ba19281aa-attachment-0',
    bio: [
      'A powerful archangel recognized in Jewish and Christian traditions.',
      'His name means "Who is like God?"',
      "Traditionally understood as a heavenly warrior who defends God's people against evil.",
      'Appears in the biblical books of Daniel, Jude, and Revelation.',
      'Associated with courage, protection, spiritual warfare, and loyalty to God.',
    ],
  },
  {
    name: 'Martin Luther',
    image:
      'https://chatgpt.com/backend-api/share/post/i_6b2c1624fb28819196eaa525e67df805/web-image/i_6b2c1624fb28819196eaa525e67df805-attachment-0',
    bio: [
      'German theologian, former Catholic monk, and leading figure of the Protestant Reformation.',
      'Challenged practices within the Catholic Church, particularly the sale of indulgences, in 1517.',
      'Emphasized salvation through faith alone (Sola Fide), Scripture as the highest authority (Sola Scriptura), and God’s grace.',
      'His work contributed to the formation of Lutheran Christianity.',
    ],
  },
  {
    name: 'John Calvin',
    image:
      'https://chatgpt.com/backend-api/share/post/i_6b2c1626c3008191a44257e0a084056f/web-image/i_6b2c1626c3008191a44257e0a084056f-attachment-0',
    bio: [
      'French theologian and influential Protestant Reformation leader.',
      "Known for teachings on God's sovereignty, divine providence, predestination, and salvation through God's grace.",
      'Author of Institutes of the Christian Religion.',
      'Influenced Presbyterian, Reformed, and other Protestant traditions.',
    ],
  },
  {
    name: 'John Wesley',
    image:
      'https://chatgpt.com/backend-api/share/post/i_6b2c1628a07481919166543a55bc5b58/web-image/i_6b2c1628a07481919166543a55bc5b58-attachment-0',
    bio: [
      'English Anglican priest and founder of the Methodist movement.',
      'Emphasized personal faith in Jesus Christ, salvation by grace through faith, holiness, prayer, and spiritual growth.',
      'Taught that Christians should pursue a transformed life through the Holy Spirit, known as sanctification.',
      'Influenced Methodism and later evangelical and holiness movements.',
    ],
  },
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
          <li key={person.name}>
            <button type="button" onClick={() => openBio(person)}>
              {person.name}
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
            <h2 id="bio-dialog-title">{selectedPerson.name}</h2>
            <div className="detail-template">
              <img
                className="detail-person-image"
                src={selectedPerson.image}
                alt={selectedPerson.name}
              />
              <div className="detail-text-placeholder">
                <ul>
                  {selectedPerson.bio.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default Bio

