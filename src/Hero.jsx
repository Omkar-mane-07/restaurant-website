import { Link } from "react-router-dom"
import resto from "../public/resto.png"
import { FaArrowRight } from "react-icons/fa"

function Hero() {
  return (
    <div id='home' className='relative h-screen w-full overflow-hidden bg-zinc-950'>
      <div 
        className='absolute inset-0 bg-cover bg-center transition-transform duration-[20000ms] scale-105 hover:scale-110'
        style={{ 
          backgroundImage: `url(${resto})`,
          filter: 'brightness(0.6) contrast(1.1)' 
        }}
      />

      <div className='absolute inset-0 bg-gradient-to-tr from-zinc-950 via-zinc-900/60 to-transparent'>
        
        <div className='container mx-auto px-8 h-full flex items-center relative z-10'>
          <div className='max-w-4xl'>
            
            <div className="flex items-center gap-4 mb-6">
              <span className='h-[1px] w-12 bg-amber-500/50'></span>
              <span className='text-amber-500 font-medium tracking-[0.6em] text-xs uppercase'>
                Est. 2024 • Haute Cuisine
              </span>
            </div>

            <h1 className='text-6xl md:text-8xl text-white mb-8 font-light tracking-tight leading-[0.9]'>
              The Art of <br />
              <span className='font-serif italic text-amber-200/90'>
                Fine Dining
              </span>
            </h1>

            <p className='text-base md:text-lg text-zinc-400 mb-12 max-w-lg leading-relaxed font-light border-l border-amber-500/30 pl-6'>
              A curated sensory experience where seasonal ingredients meet 
              unmatched culinary craftsmanship.
            </p>

            <div className='flex flex-wrap gap-6'>
              <Link 
                to="/reservation" 
                className='group flex items-center gap-4 font-medium text-sm bg-amber-600 px-10 py-5 text-white hover:bg-amber-500 transition-all duration-500 tracking-[0.2em] uppercase'
              >
                Reserve a Table
                <FaArrowRight className='text-xs group-hover:translate-x-2 transition-transform' />
              </Link>

              <Link 
                to="/menus" 
                className='flex items-center gap-4 font-medium text-sm border border-white/20 backdrop-blur-md px-10 py-5 text-white hover:bg-white hover:text-zinc-950 transition-all duration-500 tracking-[0.2em] uppercase'
              >
                The Menu
              </Link>
            </div>
            
          </div>
        </div>
      </div>

      <div className='absolute bottom-12 right-12 hidden md:flex flex-col items-center gap-4'>
         <span className='rotate-90 text-[10px] text-zinc-500 uppercase tracking-[0.4em] origin-left'>Explore</span>
         <div className='w-[1px] h-16 bg-gradient-to-b from-amber-500/50 to-transparent'></div>
      </div>
    </div>
  )
}

export default Hero
