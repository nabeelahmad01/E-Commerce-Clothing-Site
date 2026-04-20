import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
    return (
        <div>
            <div className="text-2xl text-center pt-8 border-t">
                <Title text1={'ABOUT'} text2={'US'} />
            </div>
            <div className="my-10 flex flex-col md:flex-row gap-16">
                <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
                <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
                    <p>Forever 21 is a global fashion retailer offering trendy and affordable clothing, accessories, and lifestyle products for women, men, and children. With a focus on fast fashion and staying ahead of the latest trends, Forever 21 provides a wide range of styles to suit every occasion and personal expression.</p>
                    <p>Forever 21 is a global fashion retailer offering trendy and affordable clothing, accessories, and lifestyle products for women, men, and children. With a focus on fast fashion and staying ahead of the latest trends, Forever 21 provides a wide range of styles to suit every occasion and personal expression.</p>
                    <b className='text-gray-800'>Our Mission</b>
                    <p>Forever 21 is a global fashion retailer offering trendy and affordable clothing, accessories, and lifestyle products for women, men, and children. With a focus on fast fashion and staying ahead of the latest trends, Forever 21 provides a wide range of styles to suit every occasion and personal expression.</p>
                </div>
            </div>

            <div className="text-4xl py-4">
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>
            <div className="flex flex-col md:flex-row text-sm mb-20">
                <div className="border border-gray-200 px-10 sm:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Quality Assurance:</b>
                    <p className='text-gray-600'>We stand behind the quality of our products and offer a satisfaction guarantee. If you're not happy with your purchase, we'll make it right.</p>
                </div>
                <div className="border border-gray-200 px-10 sm:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Convenience:</b>
                    <p className='text-gray-600'>Shop anytime, anywhere with our easy-to-use website and mobile app. Enjoy fast shipping and hassle-free returns.</p>
                </div>
                <div className="border border-gray-200 px-10 sm:px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Exceptional Customer Services:</b>
                    <p className='text-gray-600'>Our friendly customer support team is always ready to help you with any questions or concerns you may have.</p>
                </div>
            </div>
            <NewsletterBox />
        </div>
    )
}

export default About