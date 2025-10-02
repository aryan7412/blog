import React from 'react'
import { FaInstagram, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <div>
      <div className="mx-auto flex justify-between items-center mt-4">
        {/* Left Logo */}
        <div className="ml-24 font-bold text-2xl">
          <p>AISH BLOGS</p>
        </div>
        {/* Right Links */}
        <div className="flex items-center gap-6 text-xl">
          <p className="cursor-pointer">Posts</p>
          <p className="cursor-pointer">Authors</p>
          <FaInstagram className="text-xl cursor-pointer" />
          <FaLinkedin className="text-xl cursor-pointer" />
        </div>
      </div>
      {/* Horizontal Line */}
      <hr className='mt-4 ml-24 h-0.5 bg-black' />
    </div>
  )
}

export default Navbar
