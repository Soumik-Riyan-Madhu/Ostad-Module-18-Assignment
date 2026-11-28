import { useEffect, useRef, useState } from 'react'
import { RefreshCw, BookOpen } from 'lucide-react'

import BlogCard from '../components/BlogCard'
import Loading from '../components/Loading'

function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadingStartTime = useRef(null)

  const fetchPosts = async () => {
    loadingStartTime.current = Date.now()

    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch blog posts.')
      }

      const data = await response.json()
      setPosts(data)

    } catch (err) {
      setError(err.message || 'Something went wrong.')

    } finally {
      const elapsed = Date.now() - loadingStartTime.current
      const remainingTime = Math.max(0, 1500 - elapsed)

      setTimeout(() => {
        setLoading(false)
      }, remainingTime)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <div className="flex-grow">

      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 md:py-28">

          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 mb-6">
              <BookOpen size={17} />
              YOUR SPACE FOR IDEAS
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              Stories worth
              <span className="text-blue-600"> reading.</span>
              <br />
              Ideas worth sharing.
            </h1>

            <p className="text-base md:text-lg text-slate-500 leading-8 max-w-2xl">
              Explore interesting articles, discover new perspectives,
              and expand your knowledge with BlogSpace.
            </p>

          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section
        id="blogs"
        className="max-w-7xl mx-auto px-5 lg:px-8 py-16 md:py-20"
      >

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">

          <div>
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              Discover
            </span>

            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Latest Articles
            </h2>

            <p className="text-slate-500 mt-2">
              Explore our collection of interesting stories.
            </p>
          </div>

          {!loading && !error && (
            <span className="text-sm text-slate-500">
              {posts.length} Articles Available
            </span>
          )}

        </div>

        {/* Loading State */}
        {loading && <Loading count={6} />}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">

            <h3 className="text-lg font-semibold text-red-700 mb-2">
              Unable to Load Articles
            </h3>

            <p className="text-sm text-red-600 mb-5">
              {error}
            </p>

            <button
              onClick={fetchPosts}
              className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-lg hover:bg-red-700 transition-colors"
            >
              <RefreshCw size={16} />
              Try Again
            </button>

          </div>
        )}

        {/* Blog Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}

          </div>
        )}

      </section>

    </div>
  )
}

export default Home
