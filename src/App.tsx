
import { Link, Route, Routes } from 'react-router'

function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <section className="w-full max-w-2xl rounded-3xl border border-white/20 bg-white/10 p-10 text-center shadow-2xl backdrop-blur-2xl">
        <p className="mb-3 text-sm font-medium tracking-[0.3em] text-cyan-200">
          YOUR ACADEMIC LIFE
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-white">
          CLASSLY
        </h1>

        <p className="mt-4 text-white/70">
          Your Academic Life, Beautifully Organized.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            to="/about"
            className="rounded-xl border border-white/20 bg-white/15 px-6 py-3 text-white transition hover:bg-white/25"
          >
            Explore CLASSLY
          </Link>
        </div>

        <p className="mt-8 text-xs text-white/50">
          Project Foundation — Phase 1
        </p>
      </section>
    </main>
  )
}

function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 p-6 text-white">
      <h1 className="text-3xl font-bold">CLASSLY is ready.</h1>
      <Link to="/" className="text-cyan-200 underline">
        Back to Home
      </Link>
    </main>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#10182f] text-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  )
}
