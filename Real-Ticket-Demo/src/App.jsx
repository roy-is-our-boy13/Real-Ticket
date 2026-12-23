import { useState } from 'react'
import Bio from './components/Bio'
import Books from './components/Books'
import Movies from './components/Movies'
import crossPostImage from './assets/cross-post.jpg'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePage, setActivePage] = useState(null)

  return (
    <>
      <div className="menu">
        <button
          className="menu-tab"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-tab-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Menu</span>
        </button>
        {menuOpen && (
          <nav className="menu-links" id="menu-links" aria-label="Main menu">
            <button
              type="button"
              onClick={() => {
                setActivePage('bio')
                setMenuOpen(false)
              }}
            >
              Bio
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePage('books')
                setMenuOpen(false)
              }}
            >
              Books
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePage('movies')
                setMenuOpen(false)
              }}
            >
              Movies
            </button>
          </nav>
        )}
      </div>
      {!activePage && (
        <main className="page-content">
          <a
            className="home-image-link"
            href="https://www.facebook.com/groups/2419255661497957/posts/5926253877464767/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="home-post-image"
              src={crossPostImage}
              alt="21 reasons why you must cherish and identify with the Cross"
            />
          </a>
        </main>
      )}
      {activePage && (
        <main className="page-content">
          {activePage === 'bio' && <Bio />}
          {activePage === 'books' && <Books />}
          {activePage === 'movies' && <Movies />}
        </main>
      )}
    </>
  )
}

export default App
