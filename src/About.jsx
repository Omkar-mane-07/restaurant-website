import React from 'react'
import { FaUtensils, FaArrowRight } from "react-icons/fa";
import { PiWineFill } from "react-icons/pi";
import { Link } from 'react-router-dom';
import bgimg from "../public/tables.jpg"
import hotelimg from "../public/hotel bg.jpg"

const sections = [
  {
    title: "Our Story",
    subtitle: "A Culinary Journey",
    desc1: "Founded in 2010, Fork & Flame brings together world-class chefs and sommeliners to create an unforgettable dining experience.",
    desc2: "Our philosophy is simple: exceptional food, impeccable service, and a warm atmosphere that makes you feel at home.",
    img: hotelimg,
    features: true
  },
  {
    title: "The Quality",
    subtitle: "Our Products",
    desc1: "We source our ingredients from local farmers and producers, ensuring the freshest seasonal dishes that celebrate the region's bounty.",
    desc2: "Every product in our kitchen is selected for its superior quality and ethical sourcing standards.",
    img: bgimg,
    features: true
  },
  {
    title: "Experience",
    subtitle: "Online Table Bookings",
    desc1: "Skip the wait and secure your spot in seconds. Whether it's a romantic dinner or a family gathering, we have the perfect table for you.",
    desc2: "Receive instant confirmation and personalized service from the moment you step through our doors.",
    img: bgimg,
    button: "Book Now"
  },
  {
    title: "Luxury Stay",
    subtitle: "Spacious Room With A View",
    desc1: "Enjoy a comfortable stay with king-size beds, private balconies, and stunning ocean views that take your breath away.",
    desc2: "Our suites are designed for minimalism and relaxation, offering a quiet escape from the busy world.",
    img: bgimg,
    price: "$450/night"
  }
];

function About() {
  return (
    <div className='bg-zinc-950 overflow-hidden'>
      {sections.map((item, index) => (
        <section key={index} className={`py-24 ${index % 2 !== 0 ? 'bg-zinc-900/50' : ''}`}>
          <div className='container mx-auto px-6 lg:px-20'>
            
            {index === 0 && (
              <div className='text-center mb-20'>
                <span className='text-amber-500 font-bold tracking-[0.4em] uppercase text-sm'>Discover</span>
                <h1 className='text-5xl font-black text-white mt-2 italic'>Fork & Flame</h1>
                <div className='w-24 h-1 bg-amber-500 mx-auto mt-4 rounded-full'></div>
              </div>
            )}

            <div className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16`}>
              
              <div className='w-full md:w-1/2 relative group'>
                <div className='absolute -inset-4 bg-amber-500/10 rounded-[2rem] scale-95 group-hover:scale-100 transition-transform duration-500'></div>
                <img 
                  className='relative w-full h-[450px] object-cover rounded-[2rem] shadow-2xl group-hover:scale-[1.02] transition-all duration-500' 
                  src={item.img} 
                  alt={item.title} 
                />
                {item.price && (
                  <div className='absolute bottom-6 right-6 bg-amber-600 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl font-black text-white text-xl'>
                    {item.price}
                  </div>
                )}
              </div>

              <div className='w-full md:w-1/2 space-y-6'>
                <span className='text-amber-500 font-bold text-sm uppercase tracking-widest'>{item.title}</span>
                <h3 className='text-4xl font-black text-white leading-tight'>{item.subtitle}</h3>
                <div className='w-12 h-1 bg-amber-500 rounded-full'></div>
                
                <p className='text-zinc-400 text-lg leading-relaxed'>{item.desc1}</p>
                <p className='text-zinc-500 leading-relaxed'>{item.desc2}</p>

                {item.features && (
                  <div className='flex gap-8 pt-4'>
                    <div className='flex items-center gap-3'>
                      <div className='w-12 h-12 bg-zinc-800 text-amber-500 rounded-2xl flex items-center justify-center text-xl shadow-sm border border-white/5'>
                        <FaUtensils />
                      </div>
                      <span className='font-bold text-zinc-300'>Fine Dining</span>
                    </div>
                    <div className='flex items-center gap-3'>
                      <div className='w-12 h-12 bg-zinc-800 text-amber-500 rounded-2xl flex items-center justify-center text-xl shadow-sm border border-white/5'>
                        <PiWineFill />
                      </div>
                      <span className='font-bold text-zinc-300'>Wine Pairing</span>
                    </div>
                  </div>
                )}

                {(item.button || item.price) && (
                  <div className='pt-6'>
                    <Link to="/reservation" className='inline-flex items-center gap-3 px-8 py-4 bg-amber-600 text-white font-bold rounded-2xl hover:bg-amber-500 hover:-translate-y-1 transition-all shadow-xl shadow-amber-900/20'>
                      {item.button || "Book Suite"} <FaArrowRight />
                    </Link>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default About;
