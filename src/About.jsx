import React from 'react'
import { FaUtensils } from "react-icons/fa";

function About() {
  return (
    <div className='py-20  bg-white'>
        <div className=' container mx-auto px-8'>
          <div className='text-center mb-12'>
            <h1 className='text-3xl sm:text-4xl text-dark font-bold text-black'>
                Our Story
            </h1>
            <div className='w-20 h-1 bg-red-600 mx-auto pt-2 mt-3 '></div>

          </div>
          <div className='flex flex-col md:flex-row items-center gap-12 '>
           {/*left side image*/}
           <div className='md:w-1/2'>
           <img className='w-full h-full  object-cover rounded-2xl' src="   https://i.insider.com/5ebaf71b1441921ab0365696?width=1000&format=jpeg&auto=webp   " alt="About" />
           </div>
           {/*left side image*/}
            <div className='md:w-1/2'>
             <h3 className='text-3xl font-semibold text-dark mb-8'> A Culinary journey </h3>
             <p className=' text-gray-700  mb-4'>
                Founded in 2010 , fork & flame brings
                together world-class chefs and someliners to create an unforgettable doing experience . our 
                philosophy is simpal: exceptional food, impeccable service, and a warm atmosphere


             </p>
             <p className=' text-gray-700  mb-4'>
                 We source our ingredients from local formers and producers , ensuring the freshest
                 seasonal dishes that celebrates the regions bounty while supporting our community.

             </p>
            {/*button section*/}
            <div className='flex items-center space-x-4 '>
                <div className='flex items-center gap-2'>
                    <div className=' text-white w-12 h-12 bg-red-600 rounded-full flex items-center justify-center'>
                     <FaUtensils/>
                    </div>
                    <span className='text-dark font-semibold'>Fine Dining</span>
                </div>
                <div>

                </div>

            </div>

            </div>
          </div>
        </div>
    </div>
   
   
  )
}

export default About