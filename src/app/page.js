import { Card } from '../components/Card';
import { Hero } from './hero';

export default function HomePage() {
  const concepts = [
    {
      title: '1940s: Machine code and assembly',
      body:
        'Early programs were written as numeric instructions. Assembly added readable mnemonics so humans could understand the code.',
    },
    {
      title: '1950s-1970s: High-level and structured',
      body:
        'FORTRAN and COBOL raised the level of abstraction. Structured programming and C made software portable and easier to maintain.',
    },
    {
      title: '1980s-1990s: Objects and scripting',
      body:
        'C++, Java, and Python improved reuse and readability. JavaScript brought programming into the browser.',
    },
    {
      title: '2000s-today: Safety and concurrency',
      body:
        'Go and Rust focus on fast tooling, memory safety, and modern concurrency for large systems.',
    },
  ];

  const milestones = [
    '1957: FORTRAN popularizes high-level languages',
    '1959: COBOL targets business data processing',
    '1972: C becomes a foundation for systems software',
    '1991-1995: Python and JavaScript broaden access',
  ];

  const designGoals = [
    'Make code easier for humans to read and write',
    'Run on more hardware with fewer changes',
    'Balance speed, safety, and developer productivity',
    'Build ecosystems and libraries around communities',
  ];

  return (
    <main className="min-h-dvh bg-gradient-to-b from-stone-50 via-stone-50 to-amber-50/30">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <header className="text-center">
          <h1 className="mt-3 text-3xl font-black text-stone-900">
            Programming Languages: A Brief Timeline
          </h1>
          <p className="mt-3 text-sm text-stone-600">
            A quick look at why languages were created and how they evolved
            from raw machine code to modern, developer-friendly tools.
          </p>
        </header>

        <Hero />

        <section className="mt-10">
          <div className="flex flex-col gap-2 text-left sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-lg font-bold">Key eras</h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {concepts.map((concept) => (
              <Card key={concept.title} className="space-y-2 text-left">
                <h3 className="text-base font-semibold">{concept.title}</h3>
                <p className="text-sm text-stone-700">{concept.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <Card className="text-left">
            <h3 className="text-base font-semibold">Major milestones</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
              {milestones.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
          <Card className="text-left">
            <h3 className="text-base font-semibold">Why languages evolve</h3>
            <p className="mt-2 text-sm text-stone-700">
              The core goals stay consistent over time:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
              {designGoals.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </Card>
        </section>

        <footer className="mt-10 text-center text-xs text-stone-500">
          Thanks for reading!
        </footer>
      </div>
    </main>
  );
}
