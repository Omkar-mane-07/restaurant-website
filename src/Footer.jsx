import React from 'react'

function Footer() {
  return (
    <footer className='bg-gray-800 text-white mt-auto py-8  px-10'>
<div className='grid grid-cols-4 md:grid-cols-3 gap-6 t'>

<div className='pl-9 '>

<h1 className=' text-lg    font-bold mb-6 pl-6 '>
    About us
</h1>
<p>
    we are best team dedicate to sell best products in the market
</p>

</div>



<div className='pl-9'>
<h1 className='text-lg font-bold mb-4 '>
services
</h1>
<p>
    we are best team dedicate to sell best products in the market
</p>


</div >




<div className='flex flex-col pl-9'>

<h1 className='text-lg font-bold mb-4 '>
    About us
</h1>
<p className='text-gray-400 '>
   <li> <a href="">home</a> </li>
   <li> <a href="">about</a> </li>
   <li> <a href="">contact</a> </li>
   <li> <a href="">services</a> </li>

</p>



</div>

</div>
    </footer>
  )
}

export default Footer