const AWARDS_PAGE = 'https://mjcdata.github.io/fantasy-football/fantasy-elite-awards.html';

export const metadata = {
  title: 'Fantasy Football Awards Dashboard | Malcolm Connor',
  description: 'The full Fantasy Elite Invitational awards, including the trophy count and all award categories.',
  openGraph: { images: ['/images/fantasy-football.svg'] },
};

export default function Page() {
  return (
    <section aria-label="Fantasy Football Awards Dashboard" className="bg-[#0e130f] text-[#edf1ea]">
      <div className="flex justify-end px-4 py-3">
        <a
          href="https://github.com/mjcdata/fantasy-football"
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          View on GitHub
        </a>
      </div>
      <iframe
        src={AWARDS_PAGE}
        title="The Fantasy Elite Invitational: Full Fantasy Football Awards"
        sandbox="allow-scripts"
        className="block h-[85vh] h-[85dvh] min-h-[24rem] w-full border-0"
      />
    </section>
  );
}
