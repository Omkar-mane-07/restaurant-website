import { ImCross } from "react-icons/im";
import { FaBarsStaggered } from "react-icons/fa6";
import { Link, useLocation } from 'react-router-dom';
import { useState } from "react";

function Navbar() {
    const [showMenu, setShowMenu] = useState(false);
    const location = useLocation();

    const handleClose = () => setShowMenu(false);

    return (
        <>
            {/* Transparent to Dark Blur Transition */}
            <div className='fixed top-0 left-0 right-0 z-50 h-[80px] backdrop-blur-md bg-zinc-950/80 border-b border-white/5'>
                <div className='container mx-auto px-6 lg:px-12 h-full'>
                    <div className='flex justify-between items-center h-full'>
                        
                        {/* --- LOGO --- */}
                        <Link to="/" className='flex items-center gap-3 group'>
                            <div className="relative">
                                {/* Subtle gold glow behind logo */}
                                <div className="absolute inset-0 bg-amber-500/20 blur-lg rounded-full"></div>
                                <h1 className='relative text-xl md:text-2xl font-light text-white tracking-[0.2em] uppercase'>
                                    Fork <span className='font-serif italic text-amber-500'>&</span> Flame
                                </h1>
                            </div>
                        </Link>

                        {/* --- DESKTOP NAV --- */}
                        <nav className='hidden md:flex items-center space-x-4'>
                            {[
                                { name: "Home", path: "/" },
                                { name: "The Experience", path: "/about" },
                                { name: "Menu", path: "/menus" },
                            ].map((link) => (
                                <Link 
                                    key={link.name}
                                    to={link.path} 
                                    className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.3em] transition-all duration-500
                                    ${location.pathname === link.path ? 'text-amber-500' : 'text-zinc-400 hover:text-white'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            
                            <Link 
                                to="/reservation" 
                                className="ml-6 border border-amber-500/50 text-amber-500 text-[11px] px-8 py-3 hover:bg-amber-500 hover:text-white transition-all duration-500 uppercase tracking-[0.3em]"
                            >
                                Reservation
                            </Link>
                        </nav>

                        {/* --- MOBILE TOGGLE --- */}
                        <div className='md:hidden'>
                            <button 
                                onClick={() => setShowMenu(!showMenu)}
                                className='text-amber-500 hover:text-white transition-colors'
                            >
                                {showMenu ? <ImCross size={18} /> : <FaBarsStaggered size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MOBILE MENU OVERLAY --- */}
            <div className={`fixed inset-0 z-[100] bg-zinc-950 transition-all duration-700 ease-in-out flex flex-col items-center justify-center space-y-10 ${showMenu ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <button onClick={handleClose} className="absolute top-8 right-8 text-amber-500 p-4">
                    <ImCross size={20} />
                </button>

                {['/', '/about', '/menus', '/reservation'].map((path) => (
                    <Link 
                        key={path}
                        to={path} 
                        onClick={handleClose}
                        className="text-2xl font-light text-white uppercase tracking-[0.5em] hover:text-amber-500 transition-all duration-300"
                    >
                        {path === '/' ? 'Home' : path.replace('/', '').replace('about', 'Experience')}
                    </Link>
                ))}
                
                <div className="pt-10">
                   <p className="text-zinc-600 text-[10px] tracking-[0.5em] uppercase">Private Dining • Events</p>
                </div>
            </div>
        </>
    );
}

export default Navbar;
