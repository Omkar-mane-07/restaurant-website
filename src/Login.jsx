import React, { useState } from 'react'
import {  Link } from 'react-router-dom'
import { FaAlignJustify } from "react-icons/fa";

function Login() {

const data = {
  name:  "",
  email: "",
  password: ""

}


const [inputData, setinputData] = useState(data)
const [msg,setMsg] = useState(false)




const handleInput = (event)=>{
console.log(event.target.value);
setinputData({...inputData, [event.target.name]:event.target.value})
}


const submit =(event)=>{
event.preventDefault();

if(!inputData.name || !inputData.email || !inputData.password ){
  alert("All fields are mendatory")
}else(
  setMsg(true)
)
}
console.log(inputData);



  return (
   <>
<div className='w-full bg-white fixed z-50 shadow mb-50 h-[100px] flex items-center lg:text-lg ' >
         <div className='flex items-center justify-between px-6 sm:px-12 md:px-24'>
           
             <div className='flex items-center space-x-6'>
             <div className='flex items-center gap-2'>
 
 <FaAlignJustify/>
 <span className='text-dark text-3xl font-bold'>food delivery</span>
 
             </div>
             <div className='hidden md:flex items-center space-x-6 font-semibold text-dark ml-6'>
 
                    <Link className={location.pathname === '/' ? `text-blue-600`  : ""   } to="/">Home</Link>
                    <Link  className={location.pathname === '/products' ? `text-blue-600`  : ""   } to="/products">Products</Link>
                   <Link className={location.pathname === '/contact' ? `text-blue-600`  : ""   }  to="/contact">Contact </Link>
                   <Link  className={location.pathname === '/login' ? `text-blue-600`  : ""   } to="/login">Login</Link>
 
             </div>
             </div>
             
         </div>
     </div>


     <div className=' flex justify-center items-center  h-[100vh] w-full bg-gray-400'>

      <form onSubmit={submit} className='w-[400px]  mx-3 shadow-2xl px-8 text-center rounded-2xl'>
        <h1 className='text-blue-900 pt-2 pb-5'>{msg? inputData.name+" : Login succesfully!" : null  }</h1>
        <h1 className=' font-bold text-4xl pt-5 '>Login form</h1>
        <div>
                      <label className='flex'>Full name</label>

          <input className='   text-lg    w-[100%] h-[50px] font-bold px-2 outline-none  rounded-lg mt-3 mb-1 cursor-pointer bg-blue-950 text-white' type="text " placeholder='Name' name='name' value={inputData.name}  onChange={handleInput} />
                     <label className='flex'>email</label>

          <input  className=' text-lg  w-[100%] h-[50px] font-bold px-2 outline-none  rounded-lg mt-3 mb-1 cursor-pointer bg-blue-950 text-white'     type="email " placeholder='Email' name='email' value={inputData.email}   onChange={handleInput} />
                     <label className='flex'>password</label>

          <input  className='  text-lg    w-[100%] h-[50px] font-bold px-2 outline-none  rounded-lg mt-3 mb-1 cursor-pointer bg-blue-950 text-white  '       type="password " placeholder='Password'  name='password' value={inputData.password}   onChange={handleInput} />

        </div >
        <div className='flex justify-center items-center'>
          
          <button  className=' text-2xl  mb-3 mt-5 flex justify-center items-center bg-red-500 rounded-lg px-3 font-bold text-white'  >submit</button>
          </div>
      </form>
     </div>
</>


  )
}

export default Login