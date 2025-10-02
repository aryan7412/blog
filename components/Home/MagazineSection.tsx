import React from 'react';
import { FaArrowUp } from 'react-icons/fa'; 

interface MagazineCardProps {
  monthYear: string;
  coverImageUrl: string;
}

const MagazineCard: React.FC<MagazineCardProps> = ({ monthYear, coverImageUrl }) => (
  <div className="mb-12 ml-10">
    {/* Header */}
    <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase">WRITE BLOGS</p>
    <h1 className="text-4xl font-extrabold mb-8">{monthYear}</h1>

    {/* Cover Image Container */}
    <div className="relative w-[23rem] h-96 overflow-hidden">
      <img
        src={coverImageUrl}
        alt={`FYRRE Magazin ${monthYear} Cover`}
        className="w-[23rem] h-full object-cover"
      />
      
      {/* Overlay Content */}
      <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-between p-8 text-white">
        
        {/* Top Text (FYRRE MAGAZIN) */}
        <h2 className="text-3xl font-extrabold tracking-widest">AISH<br/>BLOGS</h2>

        {/* Bottom Right Arrow (using React Icons and rotation) */}
        <div className="absolute bottom-8 right-8">
          <FaArrowUp size={32} className="rotate-45" />
        </div>
      </div>
    </div>
  
  </div>
);

// --- 2. Sub-Component: Popular Articles List ---
interface Article {
  id: number;
  title: string;
  author: string;
}

interface PopularListProps {
  articles: Article[];
}

const PopularList: React.FC<PopularListProps> = ({ articles }) => (
  <div className="mb-12 w-[23rem] ml-10">
    <h3 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-6">MOST POPULAR</h3>
    
    {articles.map((article) => (
      <div key={article.id} className="pt-4 pb-6 border-b border-gray-200">
        <div className="flex items-start">
          {/* PadStart ensures '01', '02', etc. */}
          <span className="text-3xl font-bold mr-6 text-gray-800">{String(article.id).padStart(2, '0')}</span>
          <div>
            <h4 className="text-xl font-bold mb-1">{article.title}</h4>
            <p className="text-sm text-gray-600 font-semibold">Text <span className="font-normal">{article.author}</span></p>
          </div>
        </div>
      </div>
    ))}
  </div>
);

// --- 3. Sub-Component: Newsletter Sign-up ---

const NewsletterForm: React.FC = () => (
  <div className="bg-white p-6 md:p-8 w-[23rem] ml-10">
    <h4 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">NEWSLETTER</h4>
    <h2 className="text-3xl font-extrabold mb-6 leading-tight">Design News to your inbox</h2>
    
    <form className="space-y-4">
      <input
        type="email"
        placeholder="Email"
        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black"
      />
      <button
        type="submit"
        className="w-full px-8 py-3 bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
      >
        SIGN UP
      </button>
    </form>
  </div>
);

// --- Main Component ---

const DUMMY_ARTICLES: Article[] = [
  { id: 1, title: 'Street art festival', author: 'Cristofer Vaccaro' },
  { id: 2, title: 'Hope dies last', author: 'Anne Henry' },
  { id: 3, title: 'Artists who want to rise above', author: 'Anna Nielsen' },
];


const MagazineSection: React.FC = () => {
  return (
    <div className="max-w-md mx-auto p-4 md:p-0">
      <MagazineCard 
        monthYear="03/2022" 
        coverImageUrl="/path/to/fyree-cover.jpg" 
      />
      <PopularList 
        articles={DUMMY_ARTICLES} 
      />
      <NewsletterForm />
    </div>
  );
};

export default MagazineSection;