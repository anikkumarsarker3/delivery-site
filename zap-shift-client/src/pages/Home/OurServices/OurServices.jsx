import React from 'react';
import ServicesCard from './ServicesCard';

const OurServices = () => {
    return (
        <div className='bg-secondary px-24 rounded-4xl py-10 text-center my-14'>
            <h1 className='text-4xl text-white font-bold'>Our Services</h1>
            <p className='text-white my-5 md:w-2/3 mx-auto'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5' >
                <ServicesCard></ServicesCard>
                <ServicesCard></ServicesCard>
                <ServicesCard></ServicesCard>
                <ServicesCard></ServicesCard>
                <ServicesCard></ServicesCard>
                <ServicesCard></ServicesCard>
            </div>
        </div>
    );
};

export default OurServices;