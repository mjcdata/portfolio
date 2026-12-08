import Link from 'next/link';
import FantasyFootballAwards from './FantasyFootballAwards';

export const metadata = {
  title: 'Fantasy Football Awards | Malcolm Connor',
  description: 'Fantasy football scoring, lineup verification, and season awards from ESPN matchup data.',
  openGraph: { images: ['/images/fantasy-football.svg'] },
};

export default function Page() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-8 text-black sm:px-6">
      <header className="space-y-3 rounded-lg bg-lime-500 p-6 sm:p-8">
        <Link href="/#projects" className="underline underline-offset-4">All projects</Link>
        <p className="text-sm font-semibold">Data analytics project</p>
        <h1 className="text-3xl font-bold sm:text-5xl">Fantasy Football Awards</h1>
        <p>Season awards for the Fantasy Elite Invitational, from the biggest scoring swing to the teams that collected the most trophies.</p>
      </header>

      <FantasyFootballAwards />

      <section aria-labelledby="method-heading" className="space-y-3 rounded-lg border border-gray-300 p-6">
        <h2 id="method-heading" className="text-2xl font-semibold">How the awards are built</h2>
        <p>The refresh checks who started and who sat each week using ESPN’s weekly matchup records. It compares starter points with official matchup totals before calculating awards. Missing scores stay unknown unless a bye is confirmed.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <a className="font-semibold underline underline-offset-4" href="https://mjcdata.github.io/fantasy-football/fantasy-elite-awards.html">Full awards recap</a>
          <a className="font-semibold underline underline-offset-4" href="https://github.com/mjcdata/fantasy-football">Code and data notes on GitHub</a>
        </div>
      </section>
    </article>
  );
}
