import { Card } from '../components/Card';

export function Hero() {
  return (
    <section className="mx-auto mt-8 max-w-4xl text-left">
      <Card className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-stone-500">
          Origin story
        </p>
        <h2 className="text-xl font-black">Why programming languages exist</h2>
        <p className="text-sm text-stone-700">
          Early computers required precise, low-level instructions. Languages
          were created to make code readable, reusable, and less error-prone.
        </p>
        <ul className="list-disc pl-5 text-sm text-stone-600">
          <li>Machine code was fast but hard to maintain.</li>
          <li>High-level languages improved portability.</li>
          <li>Modern languages focus on safety and tooling.</li>
        </ul>
      </Card>
    </section>
  );
}
