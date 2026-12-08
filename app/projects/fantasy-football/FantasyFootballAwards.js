'use client';

import { useEffect, useState } from 'react';

const AWARDS_URL = 'https://mjcdata.github.io/fantasy-football/awards.json';
const FEATURED_TITLES = ['Performance of the Year', 'Boom or Bust', 'Coach of the Year'];

function isAwardsFeed(feed) {
  return feed?.version === 1
    && Number.isInteger(feed.season) && feed.season >= 2000 && feed.season <= 9999
    && Number.isInteger(feed.throughWeek) && feed.throughWeek > 0
    && Array.isArray(feed.trophies)
    && feed.trophies.every((row) => typeof row?.team === 'string'
       && Number.isInteger(row.count) && row.count > 0)
    && Array.isArray(feed.awards)
    && feed.awards.every((row) => typeof row?.title === 'string' && typeof row.summary === 'string');
}

export default function FantasyFootballAwards() {
  const [feed, setFeed] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAwards() {
      try {
        const response = await fetch(AWARDS_URL, {
          signal: controller.signal,
          cache: 'no-store',
          credentials: 'omit',
        });
        if (!response.ok) throw new Error('Awards request failed');
        const nextFeed = await response.json();
        if (!isAwardsFeed(nextFeed)) throw new Error('Unexpected awards format');
        if (!controller.signal.aborted) setFeed(nextFeed);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }

    loadAwards();
    return () => controller.abort();
  }, []);

  if (!feed) {
    return (
      <p role="status" className="rounded-lg border border-gray-300 p-6">
        {failed ? 'Award results are unavailable right now. You can still open the full awards recap below.' : 'Loading award results…'}
      </p>
    );
  }

  const featured = [
    ...FEATURED_TITLES.flatMap((title) => feed.awards.filter((award) => award.title === title)),
    ...feed.awards.filter((award) => !FEATURED_TITLES.includes(award.title)),
  ].slice(0, 3);

  return (
    <div className="space-y-8">
      <p className="text-sm font-semibold">{feed.season} season · Through Week {feed.throughWeek}</p>
      <section aria-labelledby="trophy-heading" className="space-y-3 rounded-lg border border-gray-300 p-6">
        <h2 id="trophy-heading" className="text-2xl font-semibold">Trophy count</h2>
        {feed.trophies.length ? (
          <ul className="divide-y divide-gray-200">
            {feed.trophies.map(({ team, count }) => (
              <li key={team} className="flex items-start justify-between gap-3 py-2">
                <span className="min-w-0 break-words">{team}</span>
                <span className="shrink-0 rounded bg-lime-100 px-2 font-semibold">
                  {count}<span className="sr-only"> {count === 1 ? 'trophy' : 'trophies'}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : <p>No trophy results were published for this update.</p>}
      </section>
      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="space-y-3">
          <h2 id="featured-heading" className="text-2xl font-semibold">Standout awards</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {featured.map(({ title, summary }) => (
              <li key={title} className="space-y-2 rounded-lg bg-lime-100 p-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="break-words">{summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
