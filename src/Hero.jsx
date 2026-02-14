import React from 'react'
import resto from "../public/resto.png"

function Hero() {
  return (
  <div id='home' className='relative h-screen bg-cover bg-center w-full'  style={{backgroundImage:`url(${resto})`}}         >
    <div className='opacity-50 absolute inset-0 bg-black'>
     <div className='container mx-auto px-6 h-full flex items-center z-10 relative '>
       <div className='text-white max-w-2xl'>
        <h2 className='text-5xl  mb-4 font-bold'>Experience fine Dining</h2>
        <p className='text-xl mb-8 '>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
           Perferendis voluptas ea ullam incidunt tempore eveniet repellendus,
            laborum quam. Distinctio, quas sed. Tempore, voluptate pariatur?
             Sequi quidem quibusdam doloribus eveniet modi?
        </p>
        <a className='bg-red-600 hover:bg-red-800 rounded-2xl px-8 py-3 cursor-pointer transition duration-300 transform hover:scale-105 font-bold' href="">Book a Table</a>
       </div>
     </div>
    </div>
  </div>
  )
}

export default Hero