import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({ setToken }) => {
    return (
        <div className='flex justify-between items-center py-2 px-[4%]'>
            <img className='w-[max(10%,80px)]' src={assets.logo} alt="" />
            <button onClick={() => setToken('')} className='bg-gray-600 text-white px-4 py-2  sm:px-7 rounded-full'>Logout</button>
        </div>
    )
}

export default Navbar