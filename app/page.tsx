import React from 'react'
import Heading from '@/components/Shared/Heading'
import LatestPost from '@/components/Home/LatestPost'
import BlogCard from '@/components/Home/BlogCard'
import MagazineSection from "@/components/Home/MagazineSection"

const page = () => {
  return (
    <div>
      <Heading text="BLOGS & LIFE" />
      <div className='h-[4.5rem] w-[93.4%] bg-black ml-24 mt-5'> </div>
      <LatestPost />
      <div className='flex ml-24 gap-2'>
        <div>
          <BlogCard
            imageUrl="/TestImage.webp"
            imageAlt="A drawing of a mournful face"
            title="Hope dies last"
            date="16. March 2022"
            readTime="1 Min"
            excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam."
          />
          <BlogCard
            imageUrl="/TestImage.webp"
            imageAlt="A drawing of a mournful face"
            title="Hope dies last"
            date="16. March 2022"
            readTime="1 Min"
            excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam."
          />
          <BlogCard
            imageUrl="/TestImage.webp"
            imageAlt="A drawing of a mournful face"
            title="Hope dies last"
            date="16. March 2022"
            readTime="1 Min"
            excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam."
          />
          <BlogCard
            imageUrl="/TestImage.webp"
            imageAlt="A drawing of a mournful face"
            title="Hope dies last"
            date="16. March 2022"
            readTime="1 Min"
            excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam."
          />
          <BlogCard
            imageUrl="/TestImage.webp"
            imageAlt="A drawing of a mournful face"
            title="Hope dies last"
            date="16. March 2022"
            readTime="1 Min"
            excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam."
          />
        </div>
        <div className='mt-10 ml-5'>
          <MagazineSection />
        </div>
      </div>
    </div>
  )
}

export default page