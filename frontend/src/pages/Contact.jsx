import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
    return (
        <div>
            <div className="text-2xl text-center pt-10 border-t border-gray-200">
                <Title text1={'CONTACT'} text2={'US'} />
            </div>
            <div className="flex flex-col md:flex-row gap-10 justify-center mb-28">
                <img src={assets.contact_img} className='w-full md:max-w-[480px]' alt="" />
                <div className="flex flex-col justify-center items-start gap-6">
                    <p className='font-semibold text-xl text-gray-600'>Our Store</p>
                    <p className='text-gray-600'>123 Fashion Street, New York, NY 10001</p>
                    <p className='text-gray-600'>+1 (123) 456-7890</p>
                    <p className='text-gray-600'>admin@forever.com</p>
                    <p className='font-semibold text-xl text-gray-600'>careers at Forever</p>
                    <p className='text-gray-600'>Learn more about our jobs and openings</p>
                    <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
                </div>
            </div>
            <NewsletterBox />
        </div>
    )
}

export default Contact