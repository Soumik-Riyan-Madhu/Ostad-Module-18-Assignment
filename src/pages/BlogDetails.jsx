import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

import {
  ArrowLeft,
  CalendarDays,
  UserRound,
  Clock3,
  AlertCircle,
  RefreshCw
} from 'lucide-react'

function BlogDetails() {
  const { id } = useParams()

  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadingStartTime = useRef(null)

  const fetchPost = async () => {
    loadingStartTime.current = Date.now()

    try {
      setLoading(true)
      setError('')
      setPost(null)

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      )

      if (!response.ok) {
        throw new Error('Unable to fetch this article.')
      }

      const data = await response.json()

      if (!data || !data.id) {
        throw new Error('Article not found.')
      }

      setPost(data)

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
    fetchPost()
  }, [id])

  // Loading State
  if (loading) {
    return (
      <main className="flex-grow max-w-3xl mx-auto w-full px-5 py-24">

        <div className="animate-pulse space-y-6">

          <div className="h-5 w-24 bg-slate-200 rounded" />

          <div className="h-10 w-full bg-slate-200 rounded" />

          <div className="h-5 w-2/3 bg-slate-200 rounded" />

          <div className="h-48 bg-slate-200 rounded-2xl" />

          <div className="h-4 w-full bg-slate-200 rounded" />

          <div className="h-4 w-full bg-slate-200 rounded" />

          <div className="h-4 w-3/4 bg-slate-200 rounded" />

        </div>

      </main>
    )
  }

  // Error State
  if (error) {
    return (
      <main className="flex-grow flex items-center justify-center px-5 py-20">

        <div className="text-center max-w-md">

          <AlertCircle
            size={42}
            className="text-red-500 mx-auto mb-4"
          />

          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Article Not Found
          </h2>

          <p className="text-slate-500 mb-6">
            {error}
          </p>

          <div className="flex flex-wrap justify-center gap-3">

            <button
              onClick={fetchPost}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
            >
              <RefreshCw size={16} />
              Retry
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-blue-600 font-semibold"
            >
              <ArrowLeft size={16} />
              Home
            </Link>

          </div>

        </div>

      </main>
    )
  }

  // Blog Details
  return (
    <main className="flex-grow">

      <article className="max-w-4xl mx-auto px-5 lg:px-8 py-14 md:py-20">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          Back to Articles
        </Link>

        {/* Article Header */}
        <div className="mb-8">

          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-2 rounded-full mb-6">
            Article #{post.id}
          </span>

          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight capitalize mb-8">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-500 border-y border-slate-200 py-5">

            <span className="flex items-center gap-2">
              <UserRound size={17} />
              Author #{post.userId}
            </span>

            <span className="flex items-center gap-2">
              <CalendarDays size={17} />
              Blog Article
            </span>

            <span className="flex items-center gap-2">
              <Clock3 size={17} />
              3 min read
            </span>

          </div>

        </div>

        {/* Article Cover */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl min-h-52 md:min-h-72 flex items-center justify-center mb-10 overflow-hidden">

          <div className="text-center text-white p-8">

            <span className="text-sm uppercase tracking-[0.3em] opacity-75">
              BlogSpace
            </span>

            <h2 className="text-5xl md:text-7xl font-bold mt-4">
              #{post.id}
            </h2>

            <p className="mt-3 text-blue-100">
              Ideas Worth Sharing
            </p>

          </div>

        </div>

        {/* Article Content */}
        <div className="max-w-3xl mx-auto">

          <h2 className="text-xl font-bold text-slate-900 mb-5">
            About This Article
          </h2>

          <p className="text-lg text-slate-600 leading-9 whitespace-pre-line">
            {post.body}
          </p>

          {/* Article Information */}
          <div className="mt-12 p-6 md:p-8 bg-slate-100 rounded-2xl">

            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
              Article Information
            </p>

            <p className="text-sm text-slate-600">
              Post ID: {post.id}
            </p>

            <p className="text-sm text-slate-600 mt-2">
              User ID: {post.userId}
            </p>

          </div>

        </div>

        {/* Back Button */}
        <div className="border-t border-slate-200 mt-14 pt-8">

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft size={17} />
            Explore More Articles
          </Link>

        </div>

      </article>

    </main>
  )
}

export default BlogDetails
