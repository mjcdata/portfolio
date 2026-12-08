const AWARDS_PAGE = 'https://mjcdata.github.io/fantasy-football/fantasy-elite-awards.html';

export const metadata = {
  title: 'Fantasy Football Awards | Malcolm Connor',
  description: 'The full Fantasy Elite Invitational awards, including the trophy count and all award categories.',
  openGraph: { images: ['/images/fantasy-football.svg'] },
};

export default function Page() {
  return (
    <section aria-label="Fantasy Football Awards" className="bg-[#0e130f] text-[#edf1ea]">
      <a href={AWARDS_PAGE} className="inline-block px-4 py-3 text-sm underline underline-offset-4">
        Open the original awards page
      </a>
      <iframe
        src={AWARDS_PAGE}
        title="The Fantasy Elite Invitational: Full Fantasy Football Awards"
        sandbox="allow-scripts"
        className="block h-[85vh] h-[85dvh] min-h-[24rem] w-full border-0"
      />
    </section>
  );
}
