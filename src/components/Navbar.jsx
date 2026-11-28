import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BookOpen, Menu, X } from 'lucide-react'
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  const handleSectionNavigation = (sectionId) => {
    setMenuOpen(false)

    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth'
        })
      }, 100)
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth'
      })
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2"
        >
          <div className="bg-blue-600 text-white p-2 rounded-xl">
            <BookOpen size={22} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Blogs<span className="text-blue-600"> by Soumik</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-9">

          <Link
            to="/"
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Home
          </Link>

          <button
            onClick={() => handleSectionNavigation('blogs')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Blogs
          </button>

          <Link to="/about">
            <button
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              About
            </button>
          </Link>

        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-blue-600"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-4">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            Home
          </Link>

          <button
            onClick={() => handleSectionNavigation('blogs')}
            className="block text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            Blogs
          </button>

          <button
            onClick={() => handleSectionNavigation('about')}
            className="block text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            About
          </button>

        </div>
      )}
    </header>
  )
}

export default Navbar
