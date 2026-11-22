import Navbar from "../components/layout/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <main id="home">
        {/* Hero Section */}

        <section className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-cream-50 px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
              Asma Ul Husna
            </p>

            <h1 className="arabic mt-6 text-6xl leading-relaxed text-brand-900 sm:text-7xl md:text-8xl">
              أَسْمَاءُ اللَّهِ الْحُسْنَى
            </h1>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              The 99 Beautiful Names of Allah
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-900/70 sm:text-lg">
              Explore the beautiful names of Allah, understand their meanings
              and listen to their pronunciation.
            </p>

            <a
              href="#names"
              className="mt-9 inline-flex items-center justify-center rounded-full bg-brand-900 px-9 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-800"
            >
              Explore the Names
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
