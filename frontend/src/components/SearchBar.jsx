import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { useLocation } from 'react-router-dom'

const SearchBar = () => {

    const location = useLocation();
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        if (location.pathname.includes('collection')) {
            setVisible(true);
        }
        else {
            setVisible(false)
        }
    }, [location])
    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
    return showSearch && visible ? (
        <div>
            <div className="border-t border-b bg-gray-50 border-gray-400 text-center">
                <div className="inline-flex items-center justify-content-center border border-gray-400 py-2 my-5 mx-3 px-5 rounded-full w-3/4 sm:w-1/2">
                    <input className='flex-1 outline-none text-sm bg-inherit' type="text" placeholder='Search' value={search} onChange={(e) => setSearch(e.target.value)} />
                    <img className='w-4' src={assets.search_icon} alt="" />
                </div>
                <img onClick={() => setShowSearch(false)} src={assets.cross_icon} className='inline w-3 cursor-pointer' alt="" />
            </div>
        </div>
    ) : null;
}

export default SearchBar