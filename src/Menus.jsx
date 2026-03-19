import React from 'react';
import { Data } from './Dataa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import { FiArrowRight, FiArrowLeft } from "react-icons/fi"; 

import 'swiper/css';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

function Menus() {
  return (
    <div id='menu' className='py-24 bg-zinc-950'>
      <div className='container mx-auto px-6'>
        
        <div className='text-center mb-16'>
          <span className='text-amber-500 font-bold tracking-[0.4em] text-[10px] uppercase'>Fresh & Tasty</span>
          <h1 className='text-5xl font-black text-white mt-2 italic'>Our Signature Menu</h1>
          <div className='w-16 h-[1px] bg-amber-500 mx-auto mt-6'></div>
          <p className='max-w-xl mx-auto mt-8 text-zinc-400 leading-relaxed font-light'>
            Discover a world of flavors prepared with the finest ingredients. 
            Every dish tells a story of passion and taste.
          </p>
        </div>

        <div className='max-w-7xl mx-auto relative group'>
          
          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            centeredSlides={false}
            pagination={{ 
                clickable: true,
                dynamicBullets: true 
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            navigation={{
              nextEl: ".button-next",
              prevEl: ".button-prev",
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-20 !px-4" 
          >
            {Data.map((food, index) => (
              <SwiperSlide key={index}>
                <div className='group/card bg-zinc-900/50 rounded-[2rem] shadow-2xl overflow-hidden hover:shadow-amber-500/10 transition-all duration-500 border border-white/5'>
                  
                  <div className='relative h-72 overflow-hidden'>
                    <img 
                      className='w-full h-full object-cover group-hover/card:scale-110 grayscale-[20%] group-hover/card:grayscale-0 transition-all duration-700' 
                      src={food.image} 
                      alt={food.name} 
                    />
                    <div className='absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-md px-5 py-2 rounded-full border border-amber-500/30'>
                       <span className='text-amber-500 font-bold text-lg'>{food.price}</span>
                    </div>
                  </div>

                  <div className='p-8 text-center'>
                    <h3 className='text-2xl font-bold text-white mb-2 group-hover/card:text-amber-500 transition-colors'>
                      {food.name}
                    </h3>
                    <p className='text-zinc-500 text-sm mb-8 line-clamp-2 font-light'>
                      Perfectly seasoned and served fresh with our secret house sauce and premium sides.
                    </p>
                    {/* Button changed to Gold outline */}
                    <Link to="reservation" className='block w-full py-4 rounded-xl border border-amber-600/50 text-amber-500 font-medium tracking-widest uppercase text-xs hover:bg-amber-600 hover:text-white transition-all duration-500'>
                      Book Now
                    </Link >
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="button-prev absolute top-1/2 -left-4 z-10 -translate-y-1/2 w-12 h-12 bg-zinc-900 border border-white/10 rounded-full shadow-2xl flex items-center justify-center cursor-pointer text-amber-500 hover:bg-amber-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex">
            <FiArrowLeft size={20} />
          </div>
          <div className="button-next absolute top-1/2 -right-4 z-10 -translate-y-1/2 w-12 h-12 bg-zinc-900 border border-white/10 rounded-full shadow-2xl flex items-center justify-center cursor-pointer text-amber-500 hover:bg-amber-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex">
            <FiArrowRight size={20} />
          </div>

        </div>

        <div className='text-center mt-4'>
          <button className='px-12 py-5 bg-amber-600 text-white font-medium text-xs tracking-[0.2em] uppercase rounded-full hover:bg-amber-500 transition-all shadow-xl shadow-amber-900/20'>
            Explore Entire Menu
          </button>
        </div>
      </div>

      <style>{`
        .swiper-pagination-bullet { background: rgba(255,255,255,0.2) !important; }
        .swiper-pagination-bullet-active { background: #d97706 !important; width: 30px !important; border-radius: 5px !important; }
        .swiper-pagination { bottom: 0px !important; }
      `}</style>
    </div>
  );
}

export default Menus;
