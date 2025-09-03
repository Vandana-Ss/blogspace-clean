import { Menu, PenTool, Home } from 'lucide-react'
import { Search } from 'lucide-react'
import Profile from '../assets/profile-2.jpg'
import {Link} from 'react-router-dom'

function Header({ onMenuClick }) {
    return (
        <>
            <header className='fixed top-0 left-0 z-50 w-full bg-white/70 backdrop-blur-sm flex items-center 
                               justify-between py-3 px-10 border-b border-gray-300 shadow-sm'>
                <nav className='flex justify-between items-center gap-5'>
                    <Menu size={24} onClick={onMenuClick} className='stroke-2 text-gray-600 hover:text-gray-900 cursor-pointer' />

                    <Link to="/">
                    <div className='flex gap-1 items-center'>
                        <span className='h-10 w-10 bg-gradient-to-br from-[#6366f1] to-[#8b5cf6]
                                     text-white flex justify-center items-center rounded-2xl
                                     text-2xl font-semibold'>B</span>
                        <p className='text-xl sm:text-xl md:text-xl lg:text-xl font-bold 
                            bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent'>BlogSpace</p>
                    </div>
                    </Link>

                    

                </nav>

                <nav className='border border-gray-300 rounded-full px-4 py-1 focus:outline-none focus:ring-2 
                            focus:ring-[#6366f1] flex items-center gap-2
                            focus-within:shadow-[0_0_5px_rgba(139,92,246,0.6)]'>
                    <Search size={20} className='stroke-1 text-gray-600 hover:text-gray-900' />
                    <input type="text" placeholder='Search stories' className='border-none outline-none focus:ring-0' />
                </nav>

                <nav className='flex justify-between items-center gap-5'>
                    <Link to="/home">
                    <Home size={24} className='stroke-1 text-gray-600 hover:text-gray-900 cursor-pointer transform transition-transform duration-300 hover:scale-110' />
                    </Link>
                    <Link to="/write">
                    <PenTool size={24} className='stroke-1 text-gray-600 hover:text-gray-900 cursor-pointer transform transition-transform duration-300 hover:scale-110' />
                    </Link>
                    <div className="flex justify-center items-center h-8 w-8 sm:h-10 sm:w-10 rounded-full">
                        <img src={Profile} alt="profile" className="h-full w-full rounded-full object-cover" />
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Header