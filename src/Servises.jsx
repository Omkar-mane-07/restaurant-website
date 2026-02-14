import React from 'react'

import { MdAddShoppingCart } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";




function Servises() {
  return (
    <div className='w-[90%] m-w-[1200px] my-[50px] mx-auto pb-[100px] mt-6'>
      <div>
        <p className='font-bold text-gray-600 mb-6 '>SERVICES</p>
        <h1 className='font-extrabold text-2xl mb-9 ' > OUR SERVICES AREA</h1>
        </div>

        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8'>
            
            <div className='  pt-10 bg-gray-200   shadow-lg hover:shadow-gray-800 transition-transform rounded-lg px-4 text-center shrink-0  w-[350px] aspect-[1/1.3] h-[400px]'>
                <div>
                    <h1 className=' text-green-800 flex  justify-center text-2xl items-center text-center'><MdAddShoppingCart/></h1>
                </div>
                <h4 className='text-2xl'>online shopping</h4>
                <p className=''>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia cupiditate praesentium ea quidem, corporis quasi cumque facere iusto veniam dolores autem velit fugit sint ullam tenetur minima doloribus exercitationem? Adipisci.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus in sed quia facere voluptatum itaque eum quaerat voluptate, laudantium sint laboriosam ut officiis, numquam minima illo exercitationem ducimus accusantium laborum.</p>
            </div>
        
 
            <div className='bg-gray-200 shadow-lg hover:shadow-gray-800 transition-transform rounded-lg px-4 text-center shrink-0  w-[350px] aspect-[1/1.3] h-[400px]'>
                <div>
                    <h1 className=' text-green-800 flex  justify-center text-2xl items-center text-center'>   <CiDeliveryTruck/>      </h1>
                </div>
                <h4>home delivery</h4>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus in sed quia facere voluptatum itaque eum quaerat voluptate, laudantium sint laboriosam ut officiis, numquam minima illo exercitationem ducimus accusantium laborum.</p>
            </div>

            <div className='bg-gray-200 shadow-lg hover:shadow-gray-800 transition-transform rounded-lg px-4 text-center shrink-0  w-[350px] aspect-[1/1.3] h-[400px]'>
                <div>
                    <i>+</i>
                </div>
                <h4>transaction</h4>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Impedit nobis ipsa dolorem libero laboriosam sunt voluptatibus id mollitia omnis et minus nulla sint dolor beatae, nemo eius natus officia perspiciatis.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus in sed quia facere voluptatum itaque eum quaerat voluptate, laudantium sint laboriosam ut officiis, numquam minima illo exercitationem ducimus accusantium laborum.</p>
            </div>

                       <div className='bg-gray-200 shadow-lg hover:shadow-gray-800 transition-transform rounded-lg px-4 text-center shrink-0  w-[350px] aspect-[1/1.3] h-[400px]'>

                <div>
                    <i>@</i>
                </div>
                <h4>home delivery</h4>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus in sed quia facere voluptatum itaque eum quaerat voluptate, laudantium sint laboriosam ut officiis, numquam minima illo exercitationem ducimus accusantium laborum.</p>
            </div> 


                   <div className='bg-gray-200 shadow-lg hover:shadow-gray-800 transition-transform rounded-lg px-4 text-center shrink-0  w-[350px] aspect-[1/1.3] h-[400px]'>
         <div>
                    <i>@</i>
                </div>
                <h4>home delivery</h4>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus in sed quia facere voluptatum itaque eum quaerat voluptate, laudantium sint laboriosam ut officiis, numquam minima illo exercitationem ducimus accusantium laborum.</p>
            </div>

                        <div className='bg-gray-200 shadow-lg hover:shadow-gray-800 transition-transform rounded-lg px-4 text-center shrink-0  w-[350px] aspect-[1/1.3] h-[400px]'>
    <div>
                    <i>@</i>
                </div>
                <h4>home delivery</h4>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus in sed quia facere voluptatum itaque eum quaerat voluptate, laudantium sint laboriosam ut officiis, numquam minima illo exercitationem ducimus accusantium laborum.</p>
            </div>


              </div>


        </div>

  )
}

export default Servises