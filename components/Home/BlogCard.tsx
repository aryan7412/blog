// BlogCard.tsx

import React from 'react';

// Define the shape of the props the component will accept
interface BlogCardProps {
  imageUrl: string;
  imageAlt: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  date,
  readTime,
  excerpt,
}) => {
  return (
    // The main container for the card, setting up a horizontal layout on larger screens
    <div className="max-w-[52rem] py-10 border-b border-gray-200">
      <div className="flex flex-col sm:flex-row gap-8">
        
        {/* 1. Image Container (Fixed size and aspect ratio) */}
        <div className="flex-shrink-0 w-full sm:w-64 h-60 overflow-hidden">
          {/* Using a standard <img> tag for simplicity. 
             If using Next.js, replace with <Image /> component. */}
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-full object-cover" 
          />
        </div>

        {/* 2. Content Area */}
        <div className="flex-grow flex flex-col justify-between">
          <div>
            {/* Title */}
            <h2 className="text-3xl font-extrabold mb-4 leading-tight">
              {title}
            </h2>

            {/* Excerpt */}
            <p className="text-base text-gray-700 mb-6">
              {excerpt}
            </p>
          </div>

          {/* Metadata and Button Row */}
          <div className="flex justify-between items-end mt-4">
            
            {/* Metadata (Author, Date, Read Time) */}
            <div className="flex text-sm text-gray-700 ">
              <span className="font-bold space-x-1">Date:</span>
              <span>{date}</span>
              <span className="font-bold space-x-1 ml-10">Read:</span>
              <span>{readTime}</span>
            </div>

            {/* Round Placeholder Button */}
            <button
              aria-label="Read more"
              className="w-24 h-8 border border-black rounded-full hover:bg-gray-100 transition-colors"
            >
              Village
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;

// --- Example Usage ---
/*
const App = () => {
  return (
    <BlogCard
      imageUrl="/path/to/your/image.jpg"
      imageAlt="A drawing of a mournful face"
      title="Hope dies last"
      author="Jakob Gronberg"
      date="16. March 2022"
      readTime="1 Min"
      excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam."
    />
  );
};
*/