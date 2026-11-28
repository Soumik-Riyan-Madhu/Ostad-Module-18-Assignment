import { BookOpen, ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <footer id="about" className="bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <div className="flex items-center gap-2 text-white mb-4">
              <BookOpen size={23} className="text-blue-500" />
              <span className="text-xl font-bold">
                Blogs<span className="text-blue-500"> by Soumik</span>
              </span>
            </div>

            <p className="text-sm leading-7 max-w-sm">
              Explore ideas, discover stories, and expand your knowledge
              with BlogSpace.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="/" className="hover:text-blue-400">Home</a></li>
              <li><a href="/#blogs" className="hover:text-blue-400">Blogs</a></li>
              <li><a href="/#about" className="hover:text-blue-400">About</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Explore More</h3>
            <a
              href="https://jsonplaceholder.typicode.com/posts"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:text-blue-400"
            >
              API Source <ArrowUpRight size={16} />
            </a>

            <div className="mt-4">
              <a
                href="https://github.com/Soumik-Riyan-Madhu"
                target="_blank"
                rel="noreferrer"
                className="text-sm hover:text-blue-400"
              >
                GitHub Profile 
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Blogs by Soumik. All rights reserved.</p>
          <p>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
