import { names } from "../data/names";
import NameCard from "./NameCard";

function NamesSection() {
  return (
    <section
      id="names"
      className="scroll-mt-24 border-y border-brand-900/10 bg-sage-100 px-5 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">
            Explore and Reflect
          </p>

          <h2 className="mt-5 text-3xl font-bold text-brand-900 sm:text-4xl">
            The 99 Beautiful Names
          </h2>

          <p className="mt-4 text-base leading-8 text-ink-900/65">
            Discover the beautiful names of Allah, learn their meanings and
            reflect upon their significance.
          </p>
        </div>

        {/* Names Grid */}

        <div
          dir="rtl"
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
        >
          {names.map((name) => (
            <NameCard key={name.id} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default NamesSection;
