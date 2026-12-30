'use client';
import ProjectItems from './ProjectItems';

export default function Projects() {

  return (

    <section id="projects" className="mb-8 p-6 sm:mb-8 lg:mb-12 bg-lime-500 rounded-lg shadow-md pt-14 w-full">
      <h2 className="text-3xl font-semibold text-black mb-4 border-b-2 border-black pb-2">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-4"> 
         
        <ProjectItems
          title="NBA Player Similarity"
          description="Select a player from the current NBA season and discover their five closest historical player matches using Euclidean distance."
          link="https://nba-player-similarity.vercel.app/"
          imgSrc="/images/nba.png"
          altText="NBA Player Similarity project cover"
        />

        <ProjectItems
          title="Fantasy Football Awards Dashboard"
          description="Explore the trophy count and standout awards built from weekly ESPN fantasy football lineups and scoring."
          link="/projects/fantasy-football"
          imgSrc="/images/fantasy-football.svg"
          altText="View Fantasy Football Awards Dashboard"
          sameTab
        />

        <ProjectItems
          title="Secure Agent Execution"
          description="How can AI agents execute useful tasks safely without unrestricted access to sensitive systems?"
          link="/projects/secure-agent-execution"
          imgSrc="/images/secure-agent-execution.svg"
          altText="Secure Agent Execution project cover"
          sameTab
        />

        <ProjectItems
          title="Healthcare Claims Intelligence"
          description="An interactive Tableau dashboard analyzing synthetic healthcare claims data to identify cost drivers, compare in-network and out-of-network costs, and evaluate opportunities to reduce allowed cost through network utilization shifts."
          link="/projects/healthcare-claims"
          imgSrc="/images/healthcare.png"
          altText="Healthcare Claims Intelligence Tableau Dashboard"
        />
      </div>
    </section>
  );
}
