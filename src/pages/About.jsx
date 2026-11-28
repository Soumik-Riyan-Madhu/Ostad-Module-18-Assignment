import {
  ArrowRight,
  BookOpen,
  Code2,
  Database,
  Layers3,
  MonitorSmartphone,
  Target,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  {
    icon: BookOpen,
    title: 'Explore Articles',
    description:
      'Discover a collection of articles covering different topics and ideas.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive Design',
    description:
      'Enjoy a seamless reading experience across desktop, tablet and mobile devices.',
  },
  {
    icon: Zap,
    title: 'Fast Experience',
    description:
      'Get blog content efficiently with a clean and lightweight interface.',
  },
]

const technologies = [
  { name: 'React.js', description: 'Frontend Library', icon: Code2 },
  { name: 'Tailwind CSS', description: 'Styling Framework', icon: Layers3 },
  { name: 'React Router', description: 'Page Navigation', icon: MonitorSmartphone },
  { name: 'JSONPlaceholder', description: 'REST API', icon: Database },
]

function About() {
  return (
    <main className="flex-grow bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
            <BookOpen size={16} />
            About Blogs by Soumik
          </span>

          <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            A Space for Ideas,
            <span className="block text-blue-400">Knowledge & Stories.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            BlogSpace is a modern blog platform designed to make discovering
            and reading articles simple, accessible and enjoyable.
          </p>

          <Link
            to="/"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
          >
            Explore Articles
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Our Purpose
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Making Knowledge
            <span className="text-blue-400"> Accessible.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-400">
            We believe that knowledge becomes more valuable when it is easy
            to discover and share. BlogSpace brings articles together in one
            organized place, helping readers explore different ideas and
            perspectives.
          </p>

          <p className="mt-4 leading-8 text-slate-400">
            Our goal is to provide a straightforward reading experience with
            a clean interface, simple navigation and accessible content.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-blue-600/10 blur-2xl" />

          <div className="relative rounded-3xl border border-white/10 bg-slate-900 p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
              <Target size={28} />
            </div>

            <h3 className="mt-7 text-2xl font-bold">Our Mission</h3>

            <p className="mt-4 leading-8 text-slate-400">
              To create a simple and accessible digital space where readers
              can explore articles, discover ideas and enjoy a better
              content-browsing experience.
            </p>

            <div className="mt-8 h-px bg-white/10" />

            <div className="mt-6 flex items-center gap-3 text-sm font-medium text-blue-300">
              <BookOpen size={18} />
              Read. Discover. Learn.
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-y border-white/10 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Designed for a Better
              <span className="text-blue-400"> Reading Experience.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              Everything is designed to keep browsing simple and comfortable.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-slate-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Under The Hood
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Built With Modern Technologies.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            BlogSpace is developed using modern frontend technologies and a
            public REST API.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech) => {
            const Icon = tech.icon

            return (
              <div
                key={tech.name}
                className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center transition hover:border-blue-500/40"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 font-semibold">{tech.name}</h3>

                <p className="mt-2 text-sm text-slate-500">
                  {tech.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-700 to-blue-950 px-6 py-16 text-center sm:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-300/10 blur-3xl" />

          <div className="relative">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to Explore?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100/80">
              Discover interesting articles and explore new ideas with
              BlogSpace.
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Browse All Articles
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
