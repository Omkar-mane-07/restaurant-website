import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className='bg-zinc-900 text-white pt-20 pb-10 px-6 sm:px-12'>
      <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-16'>
        
        <div className='space-y-6'>
          <h1 className='text-2xl font-black italic tracking-tighter'>
            Fork&<span className='text-amber-500'>Flame</span>
          </h1>
          <p className='text-zinc-400 leading-relaxed font-medium'>
            Bringing world-class culinary experiences to your doorstep. We are dedicated to quality, flavor, and impeccable service since 2010.
          </p>
          <div className='flex gap-4'>
            {[<FaFacebookF />, <FaInstagram />, <FaTwitter />].map((icon, i) => (
              <a key={i} href="#" className='w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all duration-300'>
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className='md:pl-10'>
          <h1 className='text-lg font-black uppercase tracking-widest mb-8 text-amber-500'>
            Quick Links
          </h1>
          <ul className='space-y-4 font-bold text-zinc-400'>
            {['Home', 'About', 'Menus', 'Reservation', 'Contact'].map((link) => (
              <li key={link}>
                <Link to={`/${link.toLowerCase()}`} className='hover:text-white hover:translate-x-2 transition-all inline-block'>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h1 className='text-lg font-black uppercase tracking-widest mb-8 text-amber-500'>
            Contact Us
          </h1>
          <ul className='space-y-4 text-zinc-400 font-medium'>
            <li className='flex items-start gap-4'>
              <FaMapMarkerAlt className='mt-1 text-amber-500' />
              <span>123 Gourmet Avenue, <br /> Culinary District, NY 10012</span>
            </li>
            <li className='flex items-center gap-4'>
              <FaEnvelope className='text-amber-500' />
              <span>hello@forkandflame.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className='max-w-[1200px] mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm font-bold'>
        <p>© 2026 Fork & Flame. All rights reserved.</p>
        <div className='flex gap-6 mt-4 md:mt-0'>
          <a href="#" className='hover:text-amber-500 transition-colors'>Privacy Policy</a>
          <a href="#" className='hover:text-amber-500 transition-colors'>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
