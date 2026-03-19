import React from 'react'
import { MdAddShoppingCart, MdOutlinePayments, MdSupportAgent } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";
import { IoFastFoodOutline } from "react-icons/io5";
import { BiShieldQuarter } from "react-icons/bi";

function Services() {
  const servicesData = [
    { id: 1, title: "Online Shopping", icon: <MdAddShoppingCart />, desc: "Experience seamless shopping with our intuitive platform. Order your favorite meals with just a few clicks from the comfort of your home." },
    { id: 2, title: "Home Delivery", icon: <CiDeliveryTruck />, desc: "Lightning-fast delivery right to your doorstep. Our dedicated fleet ensures your food arrives hot, fresh, and exactly when you expect it." },
    { id: 3, title: "Secure Transaction", icon: <MdOutlinePayments />, desc: "Multiple secure payment options including credit cards, digital wallets, and UPI. Your financial security is our top priority." },
    { id: 4, title: "Fresh Quality", icon: <IoFastFoodOutline />, desc: "We partner with top-rated kitchens to ensure every ingredient is fresh. Quality checks are performed before every single dispatch." },
    { id: 5, title: "24/7 Support", icon: <MdSupportAgent />, desc: "Got a question? Our support team is available around the clock to help you with orders, tracking, or any other queries you might have." },
    { id: 6, title: "Secure Packaging", icon: <BiShieldQuarter />, desc: "Eco-friendly, spill-proof, and tamper-evident packaging. We ensure your food stays hygienic and intact during the entire journey." },
  ];

  return (
    <div className='bg-amber-50/50 py-24'>
      <div className='max-w-[1200px] mx-auto px-6'>
        
        {/* Header Section */}
        <div className='text-center mb-16'>
          <span className='text-red-600 font-bold tracking-[0.3em] text-xs uppercase mb-3 block'>Features</span>
          <h1 className='text-4xl md:text-5xl font-black text-slate-900 italic'>Our Services Area</h1>
          <div className='w-20 h-1.5 bg-red-600 mx-auto mt-4 rounded-full'></div>
        </div>

        {/* Grid Layout */}
        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10'>
          {servicesData.map((service) => (
            <div 
              key={service.id} 
              className='group bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-red-600/10 hover:-translate-y-2 transition-all duration-500 border border-transparent hover:border-red-100'
            >
              {/* Icon Circle */}
              <div className='w-20 h-20 bg-amber-100 rounded-3xl flex items-center justify-center text-4xl text-red-600 mb-8 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 rotate-3 group-hover:rotate-12'>
                {service.icon}
              </div>

              {/* Text Content */}
              <h4 className='text-2xl font-black text-slate-800 mb-4 tracking-tight'>
                {service.title}
              </h4>
              <p className='text-slate-500 leading-relaxed font-medium'>
                {service.desc}
              </p>

              {/* Subtle Decorative Element */}
              <div className='mt-8 flex items-center text-red-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
                Learn More <span className='ml-2 text-xl'>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services;
