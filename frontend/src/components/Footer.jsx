import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div>
                    <img src={assets.logo} alt="" className='w-32 mb-5' />
                    <p className='w-full md:w-2/3 tet-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </div>
                <div>
                    <p className='font-medium text-xl mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Privacy Policy</li>
                        <li>Terms of Use</li>
                    </ul>
                </div>
                <div>
                    <p className='font-medium text-xl mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+213 555 555 555</li>
                        <li>contact@foreveryou.com</li>
                    </ul>
                </div>

            </div>
            <div>
                <hr />
                <p className='text-sm py-5 text-center'>Copyright 2026 © ForeverYou. All Rights Reserved.</p>
            </div>
        </div>
    )
}

export default Footer