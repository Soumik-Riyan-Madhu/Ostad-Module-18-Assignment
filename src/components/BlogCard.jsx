import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3 } from 'lucide-react'

function BlogCard({ post }) {
  return (
    <article className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">

      <div className="flex items-center justify-between mb-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
          Article #{post.id}
        </span>

        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <Clock3 size={14} />
          3 min read
        </span>
      </div>

      <h2 className="text-lg font-bold text-slate-900 leading-7 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
        {post.title}
      </h2>

      <p className="text-sm text-slate-500 leading-7 line-clamp-3 mb-7">
        {post.body}
      </p>

      <Link
        to={`/blog/${post.id}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
      >
        Read Article
        <ArrowUpRight size={17} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </Link>

    </article>
  )
}

export default BlogCard
