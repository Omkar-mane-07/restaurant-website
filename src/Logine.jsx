import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLock, FaEnvelope, FaUser, FaArrowLeft } from "react-icons/fa";

function Login() {
  const data = { name: "", email: "", password: "" }
  const [inputData, setinputData] = useState(data)
  const [msg, setMsg] = useState(false)

  const handleInput = (e) => {
    setinputData({ ...inputData, [e.target.name]: e.target.value })
  }

  const submit = (e) => {
    e.preventDefault();
    if (!inputData.name || !inputData.email || !inputData.password) {
      alert("All fields are mandatory")
    } else {
      setMsg(true)
    }
  }

  return (
    <div className='min-h-screen bg-zinc-950 font-sans flex flex-col justify-center items-center py-12 px-4'>
      
      <Link to="/" className='mb-8 flex items-center gap-2 text-zinc-500 font-bold hover:text-amber-500 transition-colors uppercase tracking-widest text-xs'>
        <FaArrowLeft /> Back to Website
      </Link>

      <div className='w-full max-w-[450px] bg-zinc-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/5'>
        
        {msg && (
          <div className='bg-amber-600 text-white py-4 px-6 text-center font-bold animate-fade-in'>
            Welcome back, {inputData.name}!
          </div>
        )}

        <form onSubmit={submit} className='p-10 md:p-14'>
          <div className='text-center mb-10'>
            <div className='w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-600/20 rotate-3'>
               <span className='text-white text-3xl font-black italic'>f</span>
            </div>
            <h1 className='font-black text-3xl text-white mb-2'>Login</h1>
            <p className='text-zinc-500 font-medium text-sm'>Enter your credentials to continue</p>
          </div>

          <div className='space-y-5'>
            <div className='relative group'>
              <label className='text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 mb-2 block group-focus-within:text-amber-500 transition-colors'>Full Name</label>
              <div className='relative flex items-center'>
                <FaUser className='absolute left-4 text-zinc-600 group-focus-within:text-amber-500 transition-colors' />
                <input 
                  name='name'
                  value={inputData.name}
                  onChange={handleInput}
                  className='w-full pl-12 pr-4 py-4 bg-zinc-800 border-2 border-transparent rounded-2xl outline-none focus:bg-zinc-800 focus:border-amber-600/20 transition-all font-semibold text-white placeholder:text-zinc-600' 
                  type="text" 
                  placeholder='Full Name' 
                />
              </div>
            </div>

            <div className='relative group'>
              <label className='text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 mb-2 block group-focus-within:text-amber-500 transition-colors'>Email</label>
              <div className='relative flex items-center'>
                <FaEnvelope className='absolute left-4 text-zinc-600 group-focus-within:text-amber-500 transition-colors' />
                <input 
                  name='email'
                  value={inputData.email}
                  onChange={handleInput}
                  className='w-full pl-12 pr-4 py-4 bg-zinc-800 border-2 border-transparent rounded-2xl outline-none focus:bg-zinc-800 focus:border-amber-600/20 transition-all font-semibold text-white placeholder:text-zinc-600' 
                  type="email" 
                  placeholder='Email' 
                />
              </div>
            </div>

            <div className='relative group'>
              <label className='text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 mb-2 block group-focus-within:text-amber-500 transition-colors'>Password</label>
              <div className='relative flex items-center'>
                <FaLock className='absolute left-4 text-zinc-600 group-focus-within:text-amber-500 transition-colors' />
                <input 
                  name='password'
                  value={inputData.password}
                  onChange={handleInput}
                  className='w-full pl-12 pr-4 py-4 bg-zinc-800 border-2 border-transparent rounded-2xl outline-none focus:bg-zinc-800 focus:border-amber-600/20 transition-all font-semibold text-white placeholder:text-zinc-600' 
                  type="password" 
                  placeholder='Password' 
                />
              </div>
            </div>
          </div>

          <button className='w-full mt-10 py-5 bg-amber-600 text-white font-black rounded-2xl shadow-xl shadow-amber-950/20 hover:bg-amber-500 hover:-translate-y-1 active:translate-y-0 transition-all uppercase tracking-widest text-sm'>
            Sign In
          </button>

          <p className='text-center mt-8 text-zinc-500 font-medium text-sm'>
            Don't have an account? <Link to="/reservation" className='text-amber-500 font-bold hover:underline underline-offset-4'>Register</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
