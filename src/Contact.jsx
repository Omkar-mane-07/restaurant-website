import React, { useState } from 'react'

import { Link } from 'react-router-dom'
import { FaAlignJustify } from "react-icons/fa";

function Contact() {
const data = {
    name: "",
    email: "",
    message: ""

}

const [inputData, setinputData] = useState(data)
const [msg,setMsg] = useState(false)



    const hInput = (event) =>{


        setinputData({...inputData, [event.target.name]:event.target.value})

    }

const submit =(event)=>{
event.preventDefault();

if(!inputData.name || !inputData.email || !inputData.message ){
  alert("All fields are mendatory")
}else(
  setMsg(true)
)
}
console.log(inputData);






  return (
    <>

  <div className='w-full bg-white fixed z-50 shadow flex items-center h-[100px] lg:text-lg ' >
         <div className='flex items-center justify-between px-6 sm:px-12 md:px-24 py-8'>
           
             <div className='flex items-center space-x-6'>
             <div className='flex items-center gap-2'>
 
 <FaAlignJustify/>
 <span className='text-dark text-3xl font-bold'>food delivery</span>
 
             </div>
             <div className='hidden md:flex items-center space-x-6 font-semibold text-dark ml-6'>
 
                    <Link className={location.pathname === '/' ? `text-blue-600`  : ""   } to="/">Home</Link>
                    <Link  className={location.pathname === '/products' ? `text-blue-600`  : ""   } to="/products">products</Link>
                   <Link className={location.pathname === '/contact' ? `text-blue-600`  : ""   }  to="/contact">Contact </Link>
                   <Link  className={location.pathname === '/login' ? `text-blue-600`  : ""   } to="/login">Login</Link>
 
             </div>
             </div>
             
         </div>
     </div>


<section className='flex flex-col  justify-center items-center h-[100vh] w-full  bg-gray-400 px-6 '>
   
<div className='mx-6 pb-6 flex-col justify-center items-center'>

</div>

    <form onSubmit={submit}   className='w-[400px] shadow-2xl px-5 rounded-2xl text-black mx-2 shadow-2xl'>
                <h1 className='text-yellow-800 text-2xl pt-2 pb-5 text-center'>{msg? inputData.name+" : Login succesfully!" : null  }</h1>

        <h1 className='font-bold text-center text-4xl'> Contact form</h1>
        <div className='mt-3'>
            <label >full name</label>
            <input  name="name"  value={inputData.name}  onChange={hInput}   className=' bg-blue-950 w-[100%] h-[50px] rounded-lg text-white font-bold   px-2  outline-none mt-4' type="text" placeholder='Enter your name ' required/>
        </div>

        <div>
            <label >Email adress</label>
            <input value={inputData.email}  name="email"   onChange={hInput}   className=' bg-blue-950 w-[100%] h-[50px] rounded-lg text-white font-bold   px-2  outline-none mt-4' type="text" placeholder='Enter your email' required/>
        </div>

        <div>
            <label >Message</label>
            <input name='message' value={inputData.message} onChange={hInput}    className='  bg-blue-950 w-[100%] h-[50px] rounded-lg text-white font-bold   px-2  outline-none mt-4' type="text" placeholder='Enter your message'  type="message" placeholder='enter your message ' required/>
        </div>
        <div className='flex justify-center items-center '>
        <button className=' text-white px-3 mb-3 mt-5 rounded-lg font-bold text-2xl  flex justify-center items-center bg-red-500'>submit</button>
</div>
    </form>
</section>

  </>  
  )
}

export default Contact