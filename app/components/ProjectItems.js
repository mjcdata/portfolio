'use client';

export default function ProjectItems({ title, description, link, imgSrc, altText, sameTab = false, fantasyTheme = false }) {
  return (
    <div className={fantasyTheme ? 'w-full self-start rounded-lg border border-[#e3b93e] bg-[#171e18] p-4 sm:p-6' : 'p-12 rounded-lg hover:border-none w-full'}>
      <a href={link} target={sameTab ? undefined : '_blank'} rel={sameTab ? undefined : 'noopener noreferrer'} className={fantasyTheme ? 'block overflow-hidden rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3b93e]' : 'flex justify-center'}>
        <img 
          src={imgSrc} 
          alt={altText} 
          className={fantasyTheme ? 'block h-auto w-full' : 'object-cover rounded mb-2 transform transition-all hover:scale-105'} 
          style={fantasyTheme ? undefined : { width: '100%', height: '100%' }} 
        />
      </a>
      <h3 className={fantasyTheme ? 'mt-4 text-center font-bold text-[#e3b93e]' : 'font-bold mt-2 text-black text-center'}>{title}</h3>
      <p className={fantasyTheme ? 'mt-1 text-center text-[#edf1ea]' : 'mt-1 text-black text-center'}>{description}</p>
    </div>
  );
}
