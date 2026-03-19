import { useState } from "react";
import bgimg from "../public/hotel bg.jpg"
import { Link } from 'react-router-dom';
import { FiUser, FiPhone, FiMail, FiCalendar, FiUsers, FiLayers } from "react-icons/fi";
import { register } from "./user.service";


function Reservation() {

const [user, setUser] = useState({
    name: "",
    email: "",
    contact: "",
    numofGuests: "",
    numofTables: "",
    dob: "",
    password: ""
})



const submitForm = async (e) =>{
    e.preventDefault();
    const res = await register(user);
    alert(res.message);
    setUser({
       name: "",
    email: "",
    contact: "",
    numofGuests: "",
    numofTables: "",
    dob: "",
    password: ""
    })
}

  return (
    <>
  <div className='text-center py-20 bg-zinc-950 border-b border-white/5'>
    <span className='text-amber-500 font-bold tracking-[0.4em] text-xs uppercase mb-3 block'>Reservations</span>
    <h1 className='text-5xl font-black text-white mb-4'>Book Your Experience</h1>
    <div className='w-16 h-1 bg-amber-600 mx-auto rounded-full'></div>
    <p className='max-w-xl mx-auto mt-8 text-zinc-400 leading-relaxed font-light'>
      Join us for an unforgettable culinary journey. Please fill out the form below 
      to secure your preferred table and time.
    </p>
  </div>

  <div className="flex justify-center items-center bg-zinc-950 min-h-screen w-full p-6 pb-32">
    <div className="relative w-full max-w-[900px] flex flex-col md:flex-row rounded-[3rem] shadow-2xl overflow-hidden bg-zinc-900 border border-white/5">
      
      <div 
        className="hidden md:flex md:w-2/5 bg-cover bg-center p-12 flex-col justify-end text-white relative"
        style={{ backgroundImage: `linear-gradient(to top, rgba(9, 9, 11, 0.9), transparent), url(${bgimg})` }}
      >
        <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2 italic text-amber-500">Exquisite Dining</h2>
            <p className="text-sm opacity-80 leading-relaxed font-light">"A recipe has no soul. You, as the cook, must bring soul to the recipe."</p>
        </div>
      </div>

      <form
        onSubmit={submitForm}
        className="flex-1 p-8 md:p-12 bg-zinc-900"
      >
        <div className="mb-10">
          <h3 className="text-2xl font-black text-white">Reservation Details</h3>
          <p className="text-zinc-500 text-sm">Fill in the information accurately</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {[
            { label: "Name", icon: <FiUser />, value: user.name, key: "name", type: "text", placeholder: "John Doe" },
            { label: "Contact", icon: <FiPhone />, value: user.contact, key: "contact", type: "text", placeholder: "+1 234..." },
            { label: "Email", icon: <FiMail />, value: user.email, key: "email", type: "email", placeholder: "john@example.com" },
             { label: "Password", icon: <FiMail />, value: user.password, key: "password", type: "password", placeholder: "xxx09089" },
            { label: "Date", icon: <FiCalendar />, value: user.dob, key: "dob", type: "date", placeholder: "" },
            { label: "Tables", icon: <FiLayers />, value: user.numofTables, key: "numofTables", type: "number", placeholder: "1" },
            { label: "Guests", icon: <FiUsers />, value: user.numofGuests, key: "numofGuests", type: "number", placeholder: "2" },
          ].map((item) => (
            <div key={item.key} className="relative group">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1 mb-2 block transition-colors group-focus-within:text-amber-500">
                {item.label}
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-zinc-500 group-focus-within:text-amber-500 transition-colors">
                  {item.icon}
                </span>
                <input
                  required
                  value={item.value}
                  onChange={(e) => setUser({...user, [item.key]: e.target.value})}
                  type={item.type}
                  placeholder={item.placeholder}
                  className="w-full pl-12 pr-4 py-4 bg-zinc-800 border-2 border-transparent rounded-2xl outline-none text-white font-semibold focus:bg-zinc-800 focus:border-amber-600/30 transition-all placeholder:text-zinc-600"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-6">
          <button className="w-full py-5 bg-amber-600 text-white font-bold rounded-2xl shadow-xl hover:bg-amber-500 hover:shadow-amber-600/20 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 uppercase tracking-[0.2em] text-sm">
            Confirm My Reservation
          </button>
          
          <div className="flex items-center justify-between px-2">
            <span className="h-px bg-zinc-800 flex-1"></span>
            <p className="px-4 text-xs font-bold text-zinc-600 uppercase">OR</p>
            <span className="h-px bg-zinc-800 flex-1"></span>
          </div>

          <div className="text-center">
            <Link to="/login" className="text-zinc-500 font-bold hover:text-amber-500 transition-colors text-sm underline underline-offset-8">
              Already have an account? Login here
            </Link>
          </div>
        </div>
      </form>
    </div>
  </div>
</>
  )
}

export default Reservation
