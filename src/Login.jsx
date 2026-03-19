import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaAlignJustify, FaLock, FaEnvelope, FaUser } from "react-icons/fa";

function Login() {
  const location = useLocation();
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
    <div className='min-h-screen bg-amber-50 font-sans'>
      {/* --- SLEEK NAVBAR --- */}
      <nav className='w-full bg-white/80 backdrop-blur-md fixed top-0 z-50 shadow-sm h-[80px] flex items-center'>
        <div className='container mx-auto px-6 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='bg-red-600 p-2 rounded-lg text-white'>
              <FaAlignJustify size={20} />
            </div>
            <span className='text-slate-900 text-2xl font-black italic tracking-tight'>food<span className='text-red-600'>delivery</span></span>
          </div>

          <div className='hidden md:flex items-center space-x-8 font-bold text-sm uppercase tracking-widest text-slate-600'>
            {['/', '/products', '/contact', '/login'].map((path) => (
              <Link 
                key={path}
                to={path} 
                className={`hover:text-red-600 transition-colors ${location.pathname === path ? 'text-red-600 border-b-2 border-red-600' : ''}`}
              >
                {path === '/' ? 'Home' : path.substring(1)}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* --- LOGIN SECTION --- */}
      <div className='flex justify-center items-center pt-[120px] pb-20 px-4'>
        <div className='w-full max-w-[450px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white'>
          
          {/* Success Message Header */}
          {msg && (
            <div className='bg-green-100 text-green-700 py-4 px-6 text-center font-bold animate-pulse'>
              Welcome back, {inputData.name}! Login successful.
            </div>
          )}

          <form onSubmit={submit} className='p-10 md:p-12'>
            <div className='text-center mb-10'>
              <h1 className='font-black text-4xl text-slate-900 mb-2'>Welcome Back</h1>
              <p className='text-gray-400 font-medium'>Please enter your details to login</p>
            </div>

            <div className='space-y-5'>
              {/* Name Input */}
              <div className='relative'>
                <label className='text-xs font-bold text-slate-500 uppercase ml-1 mb-2 block'>Full Name</label>
                <div className='relative flex items-center'>
                  <FaUser className='absolute left-4 text-gray-400' />
                  <input 
                    name='name'
                    value={inputData.name}
                    onChange={handleInput}
                    className='w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-red-600/20 focus:ring-4 focus:ring-red-600/5 transition-all font-semibold' 
                    type="text" 
                    placeholder='Your Name' 
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className='relative'>
                <label className='text-xs font-bold text-slate-500 uppercase ml-1 mb-2 block'>Email Address</label>
                <div className='relative flex items-center'>
                  <FaEnvelope className='absolute left-4 text-gray-400' />
                  <input 
                    name='email'
                    value={inputData.email}
                    onChange={handleInput}
                    className='w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-red-600/20 focus:ring-4 focus:ring-red-600/5 transition-all font-semibold' 
                    type="email" 
                    placeholder='mail@example.com' 
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className='relative'>
                <label className='text-xs font-bold text-slate-500 uppercase ml-1 mb-2 block'>Password</label>
                <div className='relative flex items-center'>
                  <FaLock className='absolute left-4 text-gray-400' />
                  <input 
                    name='password'
                    value={inputData.password}
                    onChange={handleInput}
                    className='w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-red-600/20 focus:ring-4 focus:ring-red-600/5 transition-all font-semibold' 
                    type="password" 
                    placeholder='••••••••' 
                  />
                </div>
              </div>
            </div>

            <div className='flex justify-between items-center mt-6 px-1'>
              <label className='flex items-center text-sm font-medium text-slate-600 cursor-pointer'>
                <input type="checkbox" className='mr-2 accent-red-600' /> Remember me
              </label>
              <a href="#" className='text-sm font-bold text-red-600 hover:underline'>Forgot Password?</a>
            </div>

            <button className='w-full mt-10 py-5 bg-red-600 text-white font-black rounded-2xl shadow-lg shadow-red-600/30 hover:bg-red-700 hover:-translate-y-1 active:translate-y-0 transition-all uppercase tracking-widest'>
              Sign In
            </button>

            <p className='text-center mt-8 text-slate-500 font-medium'>
              Don't have an account? <Link to="/contact" className='text-red-600 font-bold hover:underline'>Sign Up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
