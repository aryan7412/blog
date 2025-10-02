import React from 'react';
import { FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'; 

interface FooterLink {
  href: string;
  label: string;
}

const footerLinks: { [key: string]: FooterLink[] } = {
  column1: [
    { label: 'Art', href: '#' },
    { label: 'Design', href: '#' },
    { label: 'Architecture', href: '#' },
  ],
  column2: [
    { label: 'Magazine', href: '#' },
    { label: 'Podcast', href: '#' },
    { label: 'Authors', href: '#' },
  ],
  column3: [
    { label: 'Styleguide', href: '#' },
    { label: 'Licensing', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
};

const socialLinks = [
  { icon: FaInstagram, href: '#instagram', label: 'Instagram' },
  { icon: FaTwitter, href: '#twitter', label: 'Twitter' },
  { icon: FaYoutube, href: '#youtube', label: 'Youtube' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white px-4 md:px-8 py-10 sm:py-16 mt-[9rem]">
      <div className="max-w-full mx-auto">
        
        {/* Top Section: CTA and Subscription */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 space-y-8 lg:space-y-0">
          
          {/* CTA Text */}
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight max-w-lg leading-tight">
            DESIGN BLOGS TO YOUR INBOX
          </h2>

          {/* Subscription Form */}
          <div className="flex w-full max-w-xs sm:max-w-sm gap-6 my-auto">
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-3 text-black bg-white text-sm w-full border border-gray-300 focus:outline-none"
            />
            <button className="w-36 bg-white text-black text-sm font-semibold py-2 border border-white hover:bg-gray-200 transition-colors">
              SIGN UP
            </button>
          </div>
        </div>
        
        {/* Bottom Section: Logo/Name and Links */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          
          {/* Magazine Name/Logo */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold tracking-wider">AISH BLOGS</h3>
          </div>

          {/* Footer Navigation Links (3 Columns) */}
          <div className="grid grid-cols-3 gap-8 md:col-span-3 mt-2">
            {Object.values(footerLinks).map((links, index) => (
              <ul key={index} className="space-y-3 border-t border-gray-800">
                {links.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="text-gray-300 text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Footer Base (Copyright and Social Icons) */}
        <div className="mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-200 space-y-4 sm:space-y-0">
          
          {/* Copyright Text */}
          <div className="flex flex-col sm:flex-row space-y-1 sm:space-x-3 sm:space-y-0">
            <span>© Made by Aryan Samal</span>
            <span>– Powered by Nextjs</span>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a 
                key={href} 
                href={href} 
                aria-label={label}
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Icon size={18} /> 
              </a>
            ))}
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;