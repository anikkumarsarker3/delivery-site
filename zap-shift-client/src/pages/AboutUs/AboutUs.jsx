import React from 'react';
import { Outlet } from 'react-router';
import AboutNav from './AboutNav';
const AboutUs = () => {
    return (
        <div className='bg-white rounded-2xl p-7'>
            <div className='border-b border-dotted pb-7'>
                <h1 className='text-5xl font-bold my-5'>About Us</h1>
                <p className='text-gray-600 w-1/2'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            <AboutNav></AboutNav>
            <Outlet></Outlet>
        </div>
    );
};

export default AboutUs;